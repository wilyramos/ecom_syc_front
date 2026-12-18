"use client";

import { useState } from "react";
import { CheckCircle2, Download, FileSpreadsheet, TriangleAlert, Upload } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { buildTemplateCsv, mapRows, parseFile } from "./import";
import { downloadBlob } from "./export";
import type { ImportConfig, ImportResult } from "./types";

type ValidationIssue = { row: number; message: string };

type ImportDialogProps<TImport> = {
    config: ImportConfig<TImport>;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onFinished?: (result: ImportResult | void) => void;
};

type Step = "select" | "preview" | "importing" | "done";

/**
 * Importación masiva en 4 pasos: elegir archivo → previsualizar y validar →
 * importar solo las filas válidas → resumen. Acepta CSV y Excel.
 */
export function ImportDialog<TImport>({ config, open, onOpenChange, onFinished }: ImportDialogProps<TImport>) {
    const [step, setStep] = useState<Step>("select");
    const [fileName, setFileName] = useState("");
    const [valid, setValid] = useState<TImport[]>([]);
    const [preview, setPreview] = useState<Record<string, string>[]>([]);
    const [issues, setIssues] = useState<ValidationIssue[]>([]);
    const [missing, setMissing] = useState<string[]>([]);
    const [fileError, setFileError] = useState<string | null>(null);
    const [result, setResult] = useState<ImportResult | null>(null);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const reset = () => {
        setStep("select");
        setFileName("");
        setValid([]);
        setPreview([]);
        setIssues([]);
        setMissing([]);
        setFileError(null);
        setResult(null);
        setSubmitError(null);
    };

    const handleOpenChange = (next: boolean) => {
        if (!next && step === "importing") return;
        if (!next) reset();
        onOpenChange(next);
    };

    const downloadTemplate = () => {
        const csv = buildTemplateCsv(config.columns);
        downloadBlob(new Blob([csv], { type: "text/csv;charset=utf-8" }), `${config.templateName}-plantilla.csv`);
    };

    const handleFile = async (file: File | undefined) => {
        if (!file) return;
        setFileError(null);
        try {
            const parsed = await parseFile(file);
            if (parsed.rows.length === 0) {
                setFileError("El archivo no tiene filas de datos.");
                return;
            }
            const { mapped, missing: missingCols } = mapRows(parsed, config.columns);
            setMissing(missingCols);

            const okRows: TImport[] = [];
            const problems: ValidationIssue[] = [];
            mapped.forEach((row, index) => {
                const parsedRow = config.schema.safeParse(row);
                if (parsedRow.success) {
                    okRows.push(parsedRow.data as TImport);
                } else {
                    const message = parsedRow.error.issues.map((i) => `${i.path.join(".") || "fila"}: ${i.message}`).join("; ");
                    problems.push({ row: index + 2, message }); // +2: encabezado y base 1
                }
            });

            setFileName(file.name);
            setValid(okRows);
            setPreview(mapped.slice(0, 10));
            setIssues(problems);
            setStep("preview");
        } catch (error) {
            setFileError(error instanceof Error ? error.message : "No se pudo leer el archivo.");
        }
    };

    const confirm = async () => {
        setStep("importing");
        setSubmitError(null);
        try {
            const res = await config.onImport(valid);
            setResult(res ?? { created: valid.length });
            setStep("done");
            onFinished?.(res);
        } catch (error) {
            setSubmitError(error instanceof Error ? error.message : "La importación falló.");
            setStep("preview");
        }
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent className="sm:max-w-3xl">
                <DialogHeader>
                    <DialogTitle>Importar datos</DialogTitle>
                    <DialogDescription>Sube un archivo CSV o Excel con las columnas de la plantilla.</DialogDescription>
                </DialogHeader>

                {step === "select" && (
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed p-8 text-center">
                            <FileSpreadsheet className="size-10 text-muted-foreground" />
                            <Label htmlFor="import-file" className="cursor-pointer">
                                <span className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium hover:bg-accent">
                                    <Upload className="size-4" />
                                    Seleccionar archivo
                                </span>
                            </Label>
                            <Input
                                id="import-file"
                                type="file"
                                accept=".csv,.xlsx,.xls,text/csv"
                                className="sr-only"
                                onChange={(e) => handleFile(e.target.files?.[0])}
                            />
                            <p className="text-xs text-muted-foreground">Formatos: .csv, .xlsx</p>
                        </div>

                        <div className="flex items-center justify-between gap-4 rounded-lg bg-muted/50 p-4">
                            <div className="text-sm">
                                <p className="font-medium">¿Primera vez?</p>
                                <p className="text-muted-foreground">Descarga la plantilla con las columnas correctas.</p>
                            </div>
                            <Button variant="outline" size="sm" onClick={downloadTemplate}>
                                <Download />
                                Plantilla
                            </Button>
                        </div>

                        {fileError && (
                            <Alert variant="destructive">
                                <TriangleAlert />
                                <AlertTitle>No se pudo leer el archivo</AlertTitle>
                                <AlertDescription>{fileError}</AlertDescription>
                            </Alert>
                        )}
                    </div>
                )}

                {step === "preview" && (
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                            <span className="text-muted-foreground">{fileName}</span>
                            <Badge>{valid.length} válidas</Badge>
                            {issues.length > 0 && <Badge variant="destructive">{issues.length} con error</Badge>}
                        </div>

                        {missing.length > 0 && (
                            <Alert variant="destructive">
                                <TriangleAlert />
                                <AlertTitle>Faltan columnas</AlertTitle>
                                <AlertDescription>{missing.join(", ")}. Descarga la plantilla y vuelve a intentarlo.</AlertDescription>
                            </Alert>
                        )}

                        {submitError && (
                            <Alert variant="destructive">
                                <TriangleAlert />
                                <AlertDescription>{submitError}</AlertDescription>
                            </Alert>
                        )}

                        <div className="max-h-72 overflow-auto rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-12">Fila</TableHead>
                                        {config.columns.map((c) => (
                                            <TableHead key={c.key}>{c.label}</TableHead>
                                        ))}
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {preview.map((row, i) => (
                                        <TableRow key={i}>
                                            <TableCell>{i + 2}</TableCell>
                                            {config.columns.map((c) => (
                                                <TableCell key={c.key} className="max-w-[180px] truncate">
                                                    {row[c.key] || "—"}
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                        {preview.length >= 10 && <p className="text-xs text-muted-foreground">Mostrando las primeras 10 filas.</p>}

                        {issues.length > 0 && (
                            <div className="flex flex-col gap-1 rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm">
                                <p className="font-medium text-destructive">Filas con error (no se importarán)</p>
                                <ul className="max-h-32 list-disc overflow-auto pl-5 text-muted-foreground">
                                    {issues.slice(0, 20).map((issue) => (
                                        <li key={issue.row}>
                                            Fila {issue.row}: {issue.message}
                                        </li>
                                    ))}
                                </ul>
                                {issues.length > 20 && <p className="text-xs">…y {issues.length - 20} más.</p>}
                            </div>
                        )}
                    </div>
                )}

                {step === "importing" && (
                    <div className="flex flex-col items-center gap-3 py-10 text-sm text-muted-foreground">
                        <Spinner className="size-8" />
                        Importando {valid.length} filas…
                    </div>
                )}

                {step === "done" && (
                    <div className="flex flex-col items-center gap-3 py-8 text-center">
                        <CheckCircle2 className="size-10 text-emerald-600" />
                        <p className="font-medium">Importación completada</p>
                        <p className="text-sm text-muted-foreground">
                            {result?.message ?? `${result?.created ?? valid.length} registros importados.`}
                        </p>
                    </div>
                )}

                <DialogFooter>
                    {step === "select" && (
                        <Button variant="outline" onClick={() => handleOpenChange(false)}>
                            Cerrar
                        </Button>
                    )}
                    {step === "preview" && (
                        <>
                            <Button variant="outline" onClick={reset}>
                                Cambiar archivo
                            </Button>
                            <Button onClick={confirm} disabled={valid.length === 0 || missing.length > 0}>
                                Importar {valid.length} filas
                            </Button>
                        </>
                    )}
                    {step === "done" && <Button onClick={() => handleOpenChange(false)}>Listo</Button>}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
