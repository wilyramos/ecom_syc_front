import { Label } from "@/components/ui/label";


import { Switch } from "@/components/ui/switch"



export default function CategorySwitches({ isActive }: { isActive?: boolean }) {
    return (
        <div>
            <div className="flex items-center justify-between mb-4 max-w-xs mx-auto border p-4 rounded bg-gray-50">
                <Label htmlFor="isActive" className="text-sm font-medium text-gray-700">¿Categoría activa?</Label>
                <Switch id="isActive" name="isActive" defaultChecked={isActive} />
            </div>

            <input className="hidden" name="isActive" defaultValue={isActive ? "true" : "false"} />
        </div>
    )
}