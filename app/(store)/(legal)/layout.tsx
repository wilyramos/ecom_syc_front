import SidebarPages from "@/components/home/pages/SidebarPages";
import StoreContainer from "@/components/store/StoreContainer";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="bg-[var(--store-bg)] min-h-screen py-12 md:py-20">
            <StoreContainer className="flex flex-1 max-w-6xl pt-6 pb-20 md:pb-6">
                <SidebarPages />
                <div className="flex-1 md:pl-6">{children}</div>
            </StoreContainer>
        </div>
    );
}