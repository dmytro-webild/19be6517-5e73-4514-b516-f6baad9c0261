"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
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
      title="רונן - שירותי גז, תיקונים והתקנות"
      description="מתקין גז מוסמך המעניק שירותים מקצועיים, אמינים ובטיחותיים. מומחה להתקנות, תיקון תקלות והעברת נקודות גז בסטנדרט הגבוה ביותר."
      buttons={[
        { text: "ליצירת קשר עם רונן", href: "#contact" },
        { text: "לייעוץ מקצועי: 053-770-7216", href: "tel:0537707216" },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/front-view-worker-uniform-with-face-mask-protective-glasses_23-2148773460.jpg"
      imageAlt="licensed gas technician performing work"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="התחייבות למקצועיות ובטיחות"
      description="בתור מתקין גז מוסמך, אני מביא עמי ניסיון רב, דיוק וגישה שירותית לכל פרויקט. אני מקפיד על עבודה לפי התקן המחמיר ביותר כדי להבטיח שקט נפשי מלא בביתכם או בעסק שלכם."
      bulletPoints={[
        { title: "טכנאי מוסמך", description: "רישיון מלא לביצוע כל עבודות הגז בתקן הישראלי." },
        { title: "אמינות ומקצועיות", description: "מתן מענה מדויק לכל צורך מקצועי בבית ובמרחב העסקי." },
        { title: "בטיחות מעל הכל", description: "עבודה קפדנית, יסודית ואחראית בכל התקנה או תיקון." },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/pleased-young-male-builder-wearing-uniform-safety-helmet-showing-handshakes-gesture-purple_141793-74804.jpg"
      imageAlt="professional gas technician"
      mediaAnimation="opacity"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      title="שירותי גז מקצועיים"
      description="פתרונות איכותיים לכל מערכות הגז"
      features={[
        { title: "התקנת מערכות גז", description: "תכנון והתקנת צנרת ומערכות גז לבתים ולעסקים על פי התקנים העדכניים.", imageSrc: "http://img.b2bpic.net/free-photo/steel-pipelines-cables-plant_1359-134.jpg" },
        { title: "חיבור וניתוק כיריים", description: "ביצוע חיבורים מקצועיים לכיריים וכיריים אינדוקציה בבטיחות מלאה.", imageSrc: "http://img.b2bpic.net/free-photo/small-metal-pan-stove-kitchen_181624-32688.jpg" },
        { title: "הזזת נקודות גז", description: "שירות מקצועי לשינוי מיקום נקודות גז קימות במטבח ובמרפסת.", imageSrc: "http://img.b2bpic.net/free-photo/male-hands-with-wrench-turning-off-valves_169016-53780.jpg" },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="ליצירת קשר עם רונן"
      description="ניתן להשאיר פנייה ואחזור אליכם בהקדם לתיאום שירות מקצועי."
      inputs={[
        { name: "name", type: "text", placeholder: "שם מלא", required: true },
        { name: "phone", type: "tel", placeholder: "מספר טלפון", required: true },
      ]}
      textarea={{ name: "message", placeholder: "תאר בקצרה את הצורך שלך (התקנה/תיקון/הזזה)", rows: 4 }}
      buttonText="שלח פנייה"
      imageSrc="http://img.b2bpic.net/free-photo/confident-caucasian-adult-builder-man-uniform-writes-clipboard-with-pencil-orange_141793-69350.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="רונן - מתקין גז מוסמך"
      leftLink={{ text: "053-770-7216", href: "tel:0537707216" }}
      rightLink={{ text: "רונן שירותי גז", href: "#" }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}