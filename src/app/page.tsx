"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="medium"
        sizing="mediumLargeSizeLargeTitles"
        background="circleGradient"
        cardStyle="solid"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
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
      brandName="Ronen - Gas Services"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{ variant: "plain" }}
      logoText="Ronen - Gas Services, Repairs & Installations"
      description="טכנאי גז מוסמך ובעל רישיון מלא. מקצועיות, בטיחות ואמינות ללא פשרות. מומחה להתקנות, תיקונים, הזזת נקודות גז ובדיקות בטיחות מקיפות לבית ולעסק."
      buttons={[
        { text: "ליצירת קשר ותיאום עם רונן", href: "#contact" },
        { text: "לייעוץ מקצועי", href: "tel:0537707216" },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/front-view-worker-uniform-with-face-mask-protective-glasses_23-2148773460.jpg"
      mediaAnimation="slide-up"
      imageAlt="licensed gas technician performing safety inspection"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="רונן - שירותי גז, תיקונים והתקנות"
      description="כטכנאי גז מוסמך בעל רישיון מלא, אני מחויב לסטנדרטים הגבוהים ביותר בתחום. עם שנים של ניסיון, אני מעניק מענה אישי ומדויק לכל צרכי מערכות הגז שלכם, תוך הקפדה יתרה על בטיחות הלקוחות והתקן."
      bulletPoints={[
        { title: "מוסמך ומורשה", description: "טכנאי גז בעל רישיון משרד העבודה והרווחה." },
        { title: "בטיחות מעל הכל", description: "ביצוע בדיקות מקיפות בהתאם לתקן הישראלי." },
        { title: "שירות מקצועי", description: "התקנות, הזזת נקודות וחיבורי כיריים במקצועיות מרבית." },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/pleased-young-male-builder-wearing-uniform-safety-helmet-showing-handshakes-gesture-purple_141793-74804.jpg"
      imageAlt="licensed professional gas technician"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      title="השירותים המקצועיים שלי"
      description="פתרונות בטיחותיים ומקצועיים לכל תשתיות הגז"
      features={[
        { title: "התקנת קווי גז", description: "תכנון והתקנת צנרת גז לבתים פרטיים ועסקים לפי התקן.", imageSrc: "http://img.b2bpic.net/free-photo/steel-pipelines-cables-plant_1359-134.jpg", imageAlt: "Gas pipe installation" },
        { title: "חיבור כיריים וגז", description: "חיבור מהיר ובטוח של כיריים וכיריים אינדוקציה לנקודת הגז.", imageSrc: "http://img.b2bpic.net/free-photo/small-metal-pan-stove-kitchen_181624-32688.jpg", imageAlt: "Stove connection" },
        { title: "הזזת נקודות גז", description: "העתקת נקודות גז קיימות בהתאם לצורך במטבח או במרפסת.", imageSrc: "http://img.b2bpic.net/free-photo/male-hands-with-wrench-turning-off-valves_169016-53780.jpg", imageAlt: "Relocating gas point" },
        { title: "בדיקות בטיחות", description: "בדיקת תקינות מערכות גז ביתיות למניעת סיכונים.", imageSrc: "http://img.b2bpic.net/free-photo/architecture-workers-checking-blueprints-with-maquette_482257-8117.jpg", imageAlt: "Safety check" },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="צרו קשר עם רונן"
      description="לתיאום ביקור טכנאי, ייעוץ או שאלה - אני כאן לשירותכם. פשוט מלאו את הפרטים ונחזור אליכם בהקדם."
      inputs={[
        { name: "name", type: "text", placeholder: "שם מלא", required: true },
        { name: "phone", type: "tel", placeholder: "טלפון ליצירת קשר", required: true },
      ]}
      textarea={{ name: "message", placeholder: "פרטו כאן את השירות המבוקש (התקנה, הזזת נקודה, בדיקה...)", rows: 4 }}
      buttonText="ליצירת קשר ותיאום עם רונן"
      imageSrc="http://img.b2bpic.net/free-photo/confident-caucasian-adult-builder-man-uniform-writes-clipboard-with-pencil-orange_141793-69350.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Ronen - Gas Services"
      leftLink={{ text: "053-770-7216", href: "tel:0537707216" }}
      rightLink={{ text: "רונן שירותי גז - המומחה שלכם", href: "#" }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
