import { publicAsset } from "@/components/sitePaths";
import { preload } from "react-dom";
import { IMAGE_FILES } from "@/components/ring/projects";
import Carousel from "@/components/Carousel";

export default function Page() {
  preload(publicAsset(IMAGE_FILES[0]), { as: "image", fetchPriority: "high" });
  return <Carousel />;
}
