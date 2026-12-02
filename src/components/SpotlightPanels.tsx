import ChatPanel from "@/components/spotlight/ChatPanel";
import ReachPanel from "@/components/spotlight/ReachPanel";
import BuildPanel from "@/components/spotlight/BuildPanel";
import StackedLayers from "@/components/StackedLayers";

/** Three large showcase panels on a light canvas. On large screens they stack up layer by layer as you scroll. */
const SpotlightPanels = () => (
  <section id="spotlight" className="flex flex-col gap-3 bg-gradient-to-b from-white via-ui-50 to-white px-3 py-3 font-hero md:gap-4 md:px-4 md:py-4">
    <StackedLayers>
      <ChatPanel />
      <ReachPanel />
      <BuildPanel />
    </StackedLayers>
  </section>
);

export default SpotlightPanels;
