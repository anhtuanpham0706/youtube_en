import React from "react";
import {Composition, Folder} from "remotion";
import {EN02Pilot, EN02_DURATION} from "./episodes/EN02Pilot";
import {EN02PilotV3, EN02_V3_DURATION} from "./episodes/EN02PilotV3";
import {EnEp01Miller, EN_EP01_DURATION} from "./episodes/EnEp01Miller";

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="EN-EP01">
      <Composition id="EN-EP01-Miller" component={EnEp01Miller} durationInFrames={EN_EP01_DURATION}
        fps={30} width={1920} height={1080}/>
    </Folder>
    <Folder name="EN02">
      <Composition id="EN02-Pilot-Kokoro" component={EN02Pilot} durationInFrames={EN02_DURATION}
        fps={30} width={1920} height={1080}/>
      <Composition id="EN02-Pilot-Kokoro-v3" component={EN02PilotV3} durationInFrames={EN02_V3_DURATION}
        fps={30} width={1920} height={1080}/>
    </Folder>
  </>
);
