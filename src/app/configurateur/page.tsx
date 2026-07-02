import type { Metadata } from "next";
import Configurator from "@/components/Configurator";

export const metadata: Metadata = {
  title: "Configurateur",
  description:
    "Personnalisez votre cadre souvenir : temps, nom, pays, classement et visuel central. Prévisualisation en temps réel. 29,99 € — livraison gratuite.",
};

export default function Page() {
  return <Configurator />;
}
