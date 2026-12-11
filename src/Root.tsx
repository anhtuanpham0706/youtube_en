import React from "react";
import {Composition, Folder, Still} from "remotion";
import {EN02Pilot, EN02_DURATION} from "./episodes/EN02Pilot";
import {EN02PilotV3, EN02_V3_DURATION} from "./episodes/EN02PilotV3";
import {EnEp01Miller, EN_EP01_DURATION} from "./episodes/EnEp01Miller";
import {EnEp01Short2v3, EN_EP01_S2V3_DURATION} from "./shorts/EnEp01Short2v3";
import {EnEp01Short1, EnEp01Short2, EN_EP01_S1_DURATION, EN_EP01_S2_DURATION} from "./shorts/EnEp01Shorts";
import {EnEp02SnakeOil, EN_EP02_DURATION} from "./episodes/EnEp02SnakeOil";
import {EnEp03Brinkley, EN_EP03_DURATION} from "./episodes/EnEp03Brinkley";
import {EnEp04Sears, EN_EP04_DURATION} from "./episodes/EnEp04Sears";
import {FxLab, FX_LAB_DURATION} from "./episodes/FxLab";
import {
  BrandAvatarA,
  BrandAvatarB,
  BrandAvatarC,
  BrandBanner,
  BrandWatermark,
  ThumbEp01T1,
  ThumbEp01T2,
  ThumbEp01N1,
  ThumbEp01N2,
  ThumbEp01N3,
  ThumbEp01V1,
  ThumbEp01V2,
  ThumbEp01V3,
  ThumbEp02T1,
  ThumbEp02T2,
  ThumbEp02N1,
  ThumbEp02N2,
  ThumbEp02N3,
  ThumbEp02V1,
  ThumbEp02V2,
  ThumbEp03A1,
  ThumbEp03A2,
  ThumbEp02W1,
  ThumbEp01W1,
  ThumbEp03B1,
  ThumbEp03B2,
  ThumbEp03B4,
  ThumbEp03B5,
  ThumbEp03B3,
} from "./brand/Brand";

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="EN-EP01">
      <Composition id="EN-EP01-Miller" component={EnEp01Miller} durationInFrames={EN_EP01_DURATION}
        fps={30} width={1920} height={1080}/>
    </Folder>
    <Folder name="EN-EP01-Shorts">
      <Composition id="EN-EP01-Short1" component={EnEp01Short1} durationInFrames={EN_EP01_S1_DURATION}
        fps={30} width={1080} height={1920}/>
      <Composition id="EN-EP01-Short2" component={EnEp01Short2} durationInFrames={EN_EP01_S2_DURATION}
        fps={30} width={1080} height={1920}/>
      <Composition id="EN-EP01-Short2v3" component={EnEp01Short2v3} durationInFrames={EN_EP01_S2V3_DURATION}
        fps={30} width={1080} height={1920}/>
    </Folder>
    <Folder name="EN-EP02">
      <Composition id="EN-EP02-SnakeOil" component={EnEp02SnakeOil} durationInFrames={EN_EP02_DURATION}
        fps={30} width={1920} height={1080}/>
    </Folder>
    <Folder name="EN-EP03">
      <Composition id="EN-EP03-Brinkley" component={EnEp03Brinkley} durationInFrames={EN_EP03_DURATION}
        fps={30} width={1920} height={1080}/>
    </Folder>
    <Folder name="EN-EP04">
      <Composition id="EN-EP04-Sears" component={EnEp04Sears} durationInFrames={EN_EP04_DURATION}
        fps={30} width={1920} height={1080}/>
    </Folder>
    <Folder name="FX">
      <Composition id="FX-Lab" component={FxLab} durationInFrames={FX_LAB_DURATION}
        fps={30} width={1920} height={1080}/>
    </Folder>
    <Folder name="EN02">
      <Composition id="EN02-Pilot-Kokoro" component={EN02Pilot} durationInFrames={EN02_DURATION}
        fps={30} width={1920} height={1080}/>
      <Composition id="EN02-Pilot-Kokoro-v3" component={EN02PilotV3} durationInFrames={EN02_V3_DURATION}
        fps={30} width={1920} height={1080}/>
    </Folder>
    <Folder name="Brand">
      <Still id="Brand-Avatar-A" component={BrandAvatarA} width={800} height={800}/>
      <Still id="Brand-Avatar-B" component={BrandAvatarB} width={800} height={800}/>
      <Still id="Brand-Avatar-C" component={BrandAvatarC} width={800} height={800}/>
      <Still id="Brand-Banner" component={BrandBanner} width={2560} height={1440}/>
      <Still id="Brand-Watermark" component={BrandWatermark} width={150} height={150}/>
      <Still id="Thumb-EP01-T1" component={ThumbEp01T1} width={1280} height={720}/>
      <Still id="Thumb-EP01-T2" component={ThumbEp01T2} width={1280} height={720}/>
      <Still id="Thumb-EP01-N1" component={ThumbEp01N1} width={1280} height={720}/>
      <Still id="Thumb-EP01-N2" component={ThumbEp01N2} width={1280} height={720}/>
      <Still id="Thumb-EP01-N3" component={ThumbEp01N3} width={1280} height={720}/>
      <Still id="Thumb-EP01-V1" component={ThumbEp01V1} width={1280} height={720}/>
      <Still id="Thumb-EP01-V2" component={ThumbEp01V2} width={1280} height={720}/>
      <Still id="Thumb-EP01-V3" component={ThumbEp01V3} width={1280} height={720}/>
      <Still id="Thumb-EP02-T1" component={ThumbEp02T1} width={1280} height={720}/>
      <Still id="Thumb-EP02-T2" component={ThumbEp02T2} width={1280} height={720}/>
      <Still id="Thumb-EP02-N1" component={ThumbEp02N1} width={1280} height={720}/>
      <Still id="Thumb-EP02-N2" component={ThumbEp02N2} width={1280} height={720}/>
      <Still id="Thumb-EP02-N3" component={ThumbEp02N3} width={1280} height={720}/>
      <Still id="Thumb-EP02-V1" component={ThumbEp02V1} width={1280} height={720}/>
      <Still id="Thumb-EP02-V2" component={ThumbEp02V2} width={1280} height={720}/>
      <Still id="Thumb-EP03-A1" component={ThumbEp03A1} width={1280} height={720}/>
      <Still id="Thumb-EP03-A2" component={ThumbEp03A2} width={1280} height={720}/>
      <Still id="Thumb-EP02-W1" component={ThumbEp02W1} width={1280} height={720}/>
      <Still id="Thumb-EP01-W1" component={ThumbEp01W1} width={1280} height={720}/>
      <Still id="Thumb-EP03-B1" component={ThumbEp03B1} width={1280} height={720}/>
      <Still id="Thumb-EP03-B2" component={ThumbEp03B2} width={1280} height={720}/>
      <Still id="Thumb-EP03-B4" component={ThumbEp03B4} width={1280} height={720}/>
      <Still id="Thumb-EP03-B5" component={ThumbEp03B5} width={1280} height={720}/>
      <Still id="Thumb-EP03-B3" component={ThumbEp03B3} width={1280} height={720}/>
    </Folder>
  </>
);
