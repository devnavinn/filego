import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HideInNativeApp } from "@/components/native/hide-in-native-app";
export default function PublicPageLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <HideInNativeApp>
        <Navbar />
      </HideInNativeApp>
            {children}
            <HideInNativeApp>
        <Footer />
      </HideInNativeApp>
        </>
    );
}