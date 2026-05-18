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
        {
          name: "ראשי",
          id: "hero",
        },
        {
          name: "שירותים",
          id: "features",
        },
        {
          name: "חוות דעת",
          id: "testimonials",
        },
        {
          name: "צרו קשר",
          id: "contact",
        },
      ]}
      brandName="Ronen - Gas Services"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "plain",
      }}
      logoText="Ronen - Gas Services"
      description="טכנאי גז מוסמך ומורשה. שירות מקצועי, אמין ובטוח לכל צרכי הגז שלכם. התקנות, תיקונים ואיתור דליפות."
      buttons={[
        {
          text: "חייגו עכשיו לרונן - שירות דחוף ובטוח",
          href: "tel:0537707216",
        },
        {
          text: "קראו עוד",
          href: "#about",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/front-view-worker-uniform-with-face-mask-protective-glasses_23-2148773460.jpg"
      mediaAnimation="slide-up"
      imageAlt="gas technician professional working"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="אודות רונן - מומחה לגז"
      description="רונן הוא טכנאי גז מוסמך בעל ניסיון רב שנים בתחום. אני מתמחה במתן פתרונות בטיחותיים, התקנות ותיקונים לכל סוגי מערכות הגז לבית ולעסק. הבטיחות שלכם היא בראש סדר העדיפויות שלי."
      bulletPoints={[
        {
          title: "רישיון מלא",
          description: "טכנאי גז מוסמך מטעם משרד העבודה והרווחה.",
        },
        {
          title: "זמינות גבוהה",
          description: "שירות דחוף לקריאות חירום ותקלות גז 24/7.",
        },
        {
          title: "אחריות וביטחון",
          description: "שימוש בחומרים תקניים ועמידה בסטנדרטים המחמירים ביותר.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/pleased-young-male-builder-wearing-uniform-safety-helmet-showing-handshakes-gesture-purple_141793-74804.jpg"
      imageAlt="licensed gas technician professional"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      features={[
        {
          title: "איתור ותיקון דליפות גז",
          description: "טיפול מיידי בסיכון ובדליפות במערכת הגז.",
          imageSrc: "http://img.b2bpic.net/free-vector/plumber-flat-set_1284-10527.jpg",
          imageAlt: "gas leak repair icon professional",
        },
        {
          title: "התקנת קווי גז חדשים",
          description: "תכנון והתקנה של קווי גז לבתים פרטיים ועסקים.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-male-engineer-working-field-engineers-day-celebration_23-2151615101.jpg",
          imageAlt: "gas pipe installation modern house",
        },
        {
          title: "בדיקות בטיחות תקופתיות",
          description: "בדיקת תקינות מערכת הגז למניעת תקלות עתידיות.",
          imageSrc: "http://img.b2bpic.net/free-photo/architecture-workers-checking-blueprints-with-maquette_482257-8117.jpg",
          imageAlt: "gas safety inspection professional",
        },
      ]}
      title="השירותים שלנו"
      description="פתרונות מקיפים ומקצועיים לכל בעיות הגז"
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "1",
          badge: "סטנדרט",
          price: "250₪",
          subtitle: "ביקור טכנאי ובדיקה",
          features: [
            "בדיקת דליפות",
            "ייעוץ מקצועי",
          ],
          buttons: [
            {
              text: "קבע תור",
              href: "#contact",
            },
          ],
        },
        {
          id: "2",
          badge: "מומלץ",
          price: "450₪",
          subtitle: "חיבור כיריים",
          features: [
            "חיבור תקני",
            "בדיקת בטיחות",
          ],
          buttons: [
            {
              text: "קבע תור",
              href: "#contact",
            },
          ],
        },
        {
          id: "3",
          badge: "חירום",
          price: "550₪",
          subtitle: "שירות חירום",
          features: [
            "הגעה מיידית",
            "תיקון תקלה",
          ],
          buttons: [
            {
              text: "חייגו עכשיו",
              href: "tel:0537707216",
            },
          ],
        },
      ]}
      title="מחירון שירותים בסיסי"
      description="שקיפות מלאה במחירים הוגנים"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={true}
      title="הניסיון שלנו במספרים"
      tag="הצלחות מוכחות"
      metrics={[
        {
          id: "m1",
          value: "15+",
          description: "שנות ניסיון",
        },
        {
          id: "m2",
          value: "5000+",
          description: "בתים שטופלו",
        },
        {
          id: "m3",
          value: "100%",
          description: "בטיחות מובטחת",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "התקנת כיריים חדשות",
          price: "עבודה",
          imageSrc: "http://img.b2bpic.net/free-photo/male-hands-with-wrench-turning-off-valves_169016-53780.jpg",
          imageAlt: "gas leak repair icon professional",
        },
        {
          id: "p2",
          name: "תיקון מערכת גז חיצונית",
          price: "עבודה",
          imageSrc: "http://img.b2bpic.net/free-photo/steel-pipelines-cables-plant_1359-134.jpg",
          imageAlt: "gas pipe installation modern house",
        },
        {
          id: "p3",
          name: "בדיקת בטיחות בבניין",
          price: "עבודה",
          imageSrc: "http://img.b2bpic.net/free-photo/worker-repairing-water-heater_23-2149334227.jpg",
          imageAlt: "gas safety inspection professional",
        },
        {
          id: "p4",
          name: "חיבור תנור גז",
          price: "עבודה",
          imageSrc: "http://img.b2bpic.net/free-photo/small-metal-pan-stove-kitchen_181624-32688.jpg",
          imageAlt: "gas technician professional working",
        },
        {
          id: "p5",
          name: "החלפת ברז גז",
          price: "עבודה",
          imageSrc: "http://img.b2bpic.net/free-photo/electrical-technician-looking-focused-while-working-switchboard-with-fuses_169016-23720.jpg",
          imageAlt: "licensed gas technician professional",
        },
        {
          id: "p6",
          name: "תחזוקה מונעת",
          price: "עבודה",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-blonde-female-engineer-wearing-uniform-talking-phone-pointing-up_409827-418.jpg",
          imageAlt: "professional technician emergency call",
        },
      ]}
      title="גלריית עבודות"
      description="הצצה לעבודות התקנה ותיקון שלנו"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "ישראל כהן",
          role: "לקוח פרטי",
          company: "תל אביב",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-good-looking-thick-skinned-student-woman-with-curly-hair-casual-fashionable-clothes-looking-aside-smiling-brightfully-friend-outside-waiting-her-order-coffee-shop-life_176420-12327.jpg",
        },
        {
          id: "2",
          name: "שרה לוי",
          role: "לקוחה פרטית",
          company: "פתח תקווה",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/confident-caucasian-adult-builder-man-uniform-writes-clipboard-with-pencil-orange_141793-69350.jpg",
        },
        {
          id: "3",
          name: "יוסי מזרחי",
          role: "בעל עסק",
          company: "רמת גן",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/expressive-young-man-posing-studio_176474-38426.jpg",
        },
        {
          id: "4",
          name: "דנה אברהם",
          role: "לקוחה פרטית",
          company: "ראשון לציון",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-mechanics-workshop_329181-11867.jpg",
        },
        {
          id: "5",
          name: "אבי לוי",
          role: "ועד בית",
          company: "ירושלים",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/mature-woman-pointing-something-pretended-be-held-t-shirt-looking-merry_176474-32750.jpg",
        },
      ]}
      title="חוות דעת מהלקוחות שלנו"
      description="המלצות שניתנו על ידי לקוחות מרוצים"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="צרו קשר עם רונן"
      description="זמינים לכל שאלה, תקלה או קביעת תור"
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "שם מלא",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "טלפון ליצירת קשר",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "תיאור קצר של התקלה או השירות המבוקש",
        rows: 4,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/young-builder-man-construction-uniform-safety-helmet-talking-mobile-phone-unhappy-stress-blue-isolated-wall_141793-15984.jpg"
      buttonText="שלחו הודעה"
      imageAlt="professional technician emergency call"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Ronen - Gas Services"
      leftLink={{
        text: "053-770-7216",
        href: "tel:0537707216",
      }}
      rightLink={{
        text: "כל הזכויות שמורות",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
