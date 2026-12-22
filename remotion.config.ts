import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setCodec("h264");
Config.setChromiumOpenGlRenderer("angle");
Config.setConcurrency(2);
Config.setOverwriteOutput(true);
