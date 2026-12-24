import Link from "next/link";
import { PageHead } from "@/components/ui/bits";

export const metadata = { title: "पृष्ठ नहीं मिला" };

export default function NotFound() {
  return (
    <PageHead title="यह पृष्ठ नहीं मिला" note="लिंक पुराना हो सकता है। मदद के लिए संपर्क पृष्ठ पर जाएं।">
      <div className="mt-5 flex flex-wrap gap-3">
        <Link href="/sampark" className="btn btn-crimson">संपर्क करें</Link>
        <Link href="/" className="btn btn-white">मुख्य पृष्ठ</Link>
      </div>
    </PageHead>
  );
}
