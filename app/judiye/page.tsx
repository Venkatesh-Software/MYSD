import { PageHead } from "@/components/ui/bits";
import { getData } from "@/lib/data";
import { pageMeta } from "@/lib/meta";
import { JoinForm } from "./join_form";

export const metadata = pageMeta("संगठन से जुड़ें", "धाराशिव जिले के माहेश्वरी युवा संगठन से जुड़ने के लिए छोटा फॉर्म भरें और WhatsApp पर भेजें।", "/judiye");

export default async function Join() {
  const { settings } = await getData();
  return (
    <>
      <PageHead title="संगठन से जुड़ें" note="यह छोटा फॉर्म भरें। आपका संदेश WhatsApp पर तैयार खुलेगा, बस भेज दें।" />
      <div className="wrap pb-14"><JoinForm helpline={settings.helplineWhatsApp} /></div>
    </>
  );
}
