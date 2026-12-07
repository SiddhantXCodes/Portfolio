import PaperTexture from "@/components/overprint/PaperTexture";
import PressBar from "@/components/overprint/PressBar";
import Masthead from "@/components/overprint/Masthead";
import Ticker from "@/components/overprint/Ticker";
import Colophon from "@/components/overprint/Colophon";
import Work from "@/components/overprint/Work";
import Register from "@/components/overprint/Register";
import InkKeys from "@/components/overprint/InkKeys";
import ContactSheet from "@/components/overprint/ContactSheet";
import OpFooter from "@/components/overprint/OpFooter";

export default function Home() {
  return (
    <div id="top">
      <PaperTexture />
      <PressBar />
      <Masthead />
      <Ticker />
      <main>
        <Colophon />
        <Work />
        <Register />
        <InkKeys />
        <ContactSheet />
      </main>
      <OpFooter />
    </div>
  );
}
