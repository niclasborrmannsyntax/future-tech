import SectionDivider from "../../components/SectionDivider";
import SectionPlaceholder from "../../components/SectionPlaceholder";

interface HomeProps {}

export default function Home(homeProps: HomeProps) {
  return (
    <>
      <SectionPlaceholder />
      <SectionDivider
        title={"FutureTech Features"}
        tagText={"Unlock the Power of"}
      />
      <SectionPlaceholder />
      <SectionDivider
        title={"A Knowledge Treasure Trove"}
        tagText={"Explore FutureTech's In-Depth Blog Posts"}
      />
      <SectionPlaceholder />
      <SectionDivider
        title={"Your Gateway to In-Depth Information"}
        tagText={"Unlock Valuable Knowledge with FutureTech's Resources"}
      />
      <SectionPlaceholder />
      <SectionDivider
        title={"Real Words from Real Readers"}
        tagText={"What Our Readers Say"}
      />
    </>
  );
}
