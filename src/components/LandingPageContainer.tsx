import ContainerBox from "./ContainerBox";

export default function LandingPageContainer() {
  return (
    <div className="grid grid-cols-3 grid-rows-2 gap-3 mb-16">
      <ContainerBox description={"lorem"} title={"Det här är vi"} />
      <ContainerBox description={"lorem"} title={"Mål"} />
      <ContainerBox description={"lorem"} title={"Varför"} />
      <ContainerBox description={"lorem"} title={"Motivera"} />
      <ContainerBox description={"lorem"} title={"Priser"} />
      <ContainerBox description={"lorem"} title={"Hur"} />
    </div>
  );
}
