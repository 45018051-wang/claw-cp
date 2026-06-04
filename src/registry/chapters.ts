import type { ChapterDef } from "./types";
import Coldopen from "../chapters/01-coldopen/Coldopen";
import WhatIs from "../chapters/02-what-is/WhatIs";
import ZeroSetup from "../chapters/03-zero-setup/ZeroSetup";
import Chat from "../chapters/04-chat/Chat";
import Channels from "../chapters/05-channels/Channels";
import Skills from "../chapters/06-skills/Skills";
import Cron from "../chapters/07-cron/Cron";
import ThemeProxy from "../chapters/08-theme-proxy/ThemeProxy";
import Tech from "../chapters/09-tech/Tech";
import Closing from "../chapters/10-closing/Closing";

import co_narrations from "../chapters/01-coldopen/narrations";
import wi_narrations from "../chapters/02-what-is/narrations";
import zs_narrations from "../chapters/03-zero-setup/narrations";
import ch_narrations from "../chapters/04-chat/narrations";
import ca_narrations from "../chapters/05-channels/narrations";
import sk_narrations from "../chapters/06-skills/narrations";
import cr_narrations from "../chapters/07-cron/narrations";
import tp_narrations from "../chapters/08-theme-proxy/narrations";
import te_narrations from "../chapters/09-tech/narrations";
import cl_narrations from "../chapters/10-closing/narrations";

export const CHAPTERS: ChapterDef[] = [
  { id: "01-coldopen",   title: "开场",    Component: Coldopen,    narrations: co_narrations },
  { id: "02-what-is",    title: "产品",    Component: WhatIs,      narrations: wi_narrations },
  { id: "03-zero-setup", title: "零配置",  Component: ZeroSetup,   narrations: zs_narrations },
  { id: "04-chat",       title: "聊天",    Component: Chat,        narrations: ch_narrations },
  { id: "05-channels",   title: "多渠道",  Component: Channels,   narrations: ca_narrations },
  { id: "06-skills",     title: "技能",    Component: Skills,      narrations: sk_narrations },
  { id: "07-cron",       title: "自动化",  Component: Cron,        narrations: cr_narrations },
  { id: "08-theme-proxy",title: "主题",   Component: ThemeProxy,   narrations: tp_narrations },
  { id: "09-tech",       title: "技术栈",  Component: Tech,         narrations: te_narrations },
  { id: "10-closing",    title: "结尾",    Component: Closing,      narrations: cl_narrations },
];