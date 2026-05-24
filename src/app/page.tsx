"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import { Wrench, ShieldCheck, PhoneCall } from "lucide-react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import SplitAbout from '@/components/sections/about/SplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="medium"
        sizing="mediumLargeSizeLargeTitles"
        background="none"
        cardStyle="outline"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarStyleFullscreen
            navItems={[
              { name: "ראשי", id: "hero" },
              { name: "אודות", id: "about" },
              { name: "שירותים", id: "features" },
              { name: "צרו קשר", id: "contact" },
            ]}
            brandName="רונן - שירותי גז"
          />
        </div>

        <div id="hero" data-section="hero">
          <HeroBillboardScroll
            background={{ variant: "plain" }}
            title="רונן - שירותי גז מוסמכים"
            description="טכנאי גז מוסמך ומקצועי המעניק שירות אמין, יסודי ובטוח לכל צרכי הגז בבית ובעסק."
            buttons={[
              { text: "ליצירת קשר", href: "#contact" },
              { text: "חיוג מהיר: 053-770-7216", href: "tel:0537707216" },
            ]}
            imageSrc="https://img.b2bpic.net/free-photo/front-view-worker-uniform-with-protective-glasses_23-2148773460.jpg"
            imageAlt="licensed gas technician"
            imageClassName="rounded-none object-cover"
          />
        </div>

        <div id="about" data-section="about">
          <SplitAbout
            textboxLayout="split"
            useInvertedBackground={false}
            tag="אודותי"
            tagIcon={ShieldCheck}
            title="מקצוענות ללא פשרות"
            description="עם ניסיון עשיר בתחום הגז, אני מתחייב לסטנדרט עבודה גבוה ביותר. כל התקנה, תיקון או הזזה מתבצעים על פי תקני הבטיחות המחמירים, כדי להבטיח את השקט הנפשי שלך."
            bulletPoints={[
              { title: "טכנאי מוסמך", description: "רישיון מורשה לביצוע כל עבודות הגז בתקן הישראלי.", icon: Wrench },
              { title: "שירות אמין", description: "יחס אישי, זמינות ומענה מקצועי לכל לקוח.", icon: PhoneCall },
              { title: "בטיחות מעל הכל", description: "ביצוע עבודה יסודית ללא קיצורי דרך.", icon: ShieldCheck },
            ]}
            imageSrc="https://img.b2bpic.net/free-photo/pleased-young-male-builder-uniform_141793-74804.jpg"
            imageAlt="professional gas technician"
            imageClassName="rounded-none object-cover"
          />
        </div>

        <div id="features" data-section="features">
          <FeatureCardSix
            textboxLayout="default"
            useInvertedBackground={true}
            title="השירותים המקצועיים שלי"
            description="פתרונות גז מתקדמים לכל סוגי המערכות"
            imageClassName="rounded-none object-cover"
            features={[
              { title: "התקנת מערכות גז", description: "תכנון והתקנה מוקפדת של קווי גז לבתים פרטיים ועסקים.", imageSrc: "https://img.b2bpic.net/free-photo/steel-pipelines-cables-plant_1359-134.jpg" },
              { title: "חיבור כיריים", description: "חיבור מקצועי ובטוח לכיריים וכיריים אינדוקציה.", imageSrc: "https://img.b2bpic.net/free-photo/small-metal-pan-stove-kitchen_181624-32688.jpg" },
              { title: "הזזת נקודות גז", description: "שירות אמין להעברת נקודות גז במיקום חדש ללא דליפות.", imageSrc: "https://img.b2bpic.net/free-photo/male-hands-with-wrench-turning-off-valves_169016-53780.jpg" },
            ]}
          />
        </div>

        <div id="contact" data-section="contact">
          <ContactSplitForm
            useInvertedBackground={false}
            title="צרו קשר עם רונן"
            description="זמין לכל שאלה, התייעצות או הזמנת שירות. השאירו פרטים ואחזור אליכם בהקדם."
            inputs={[
              { name: "name", type: "text", placeholder: "שם מלא", required: true },
              { name: "phone", type: "tel", placeholder: "מספר טלפון", required: true },
            ]}
            textarea={{ name: "message", placeholder: "תיאור השירות הדרוש (התקנה/תיקון/אחר)", rows: 4 }}
            buttonText="שלח הודעה"
            imageSrc="https://img.b2bpic.net/free-photo/confident-builder-man-writes-clipboard_141793-69350.jpg"
            mediaClassName="rounded-none object-cover"
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterLogoReveal
            logoText="רונן - שירותי גז"
            leftLink={{ text: "053-770-7216", href: "tel:0537707216" }}
            rightLink={{ text: "רונן שירותי גז", href: "#" }}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
