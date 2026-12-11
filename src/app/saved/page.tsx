import SectionPage from "../section-page";
import { SavedBids } from "./saved-bids";

export default function SavedPage() {
  return (
    <SectionPage
      title="관심 공고"
      description="저장한 공고를 최신 수집 공고와 비교합니다. 관심 공고는 현재 브라우저에 저장됩니다."
    >
      <SavedBids />
    </SectionPage>
  );
}
