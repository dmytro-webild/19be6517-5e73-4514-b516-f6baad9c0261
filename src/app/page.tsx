"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import { Phone, MessageCircle } from "lucide-react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroPersonalLinks from '@/components/sections/hero/HeroPersonalLinks';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import SplitAbout from '@/components/sections/about/SplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="medium"
        sizing="mediumSizeLargeTitles"
        background="none"
        cardStyle="glass-elevated"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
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
            brandName="מתקין גז"
          />
        </div>

        <div id="hero" data-section="hero">
          <HeroPersonalLinks
            background={{ variant: "plain" }}
            title="שירותי גז לכל תיקוני גז והתקנות גז - מתקין גז"
            linkCards={[
              { title: "חיוג מהיר", description: "053-770-7216", button: { text: "חייגו עכשיו", href: "tel:0537707216" }, icon: Phone, imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D9aBjeT4wtoteawQdxkJGNuudz/uploaded-1779631807455-cxkw4nm2.jpg?_wi=1" },
              { title: "וואטסאפ", description: "זמין לכל שאלה", button: { text: "שלחו הודעה", href: "https://wa.me/972537707216" }, icon: MessageCircle, imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D9aBjeT4wtoteawQdxkJGNuudz/uploaded-1779631807455-gc9lwbci.jpg?_wi=1" }
            ]}
          />
        </div>

        <div id="about" data-section="about">
          <SplitAbout
            textboxLayout="split"
            useInvertedBackground={false}
            mediaAnimation="slide-up"
            title="מעל 20 שנות ניסיון – פותר כל בעיה!"
            description="השירות הכי מהיר שיש – מומחה לעבודה עם מסעדות, מוסדות והמגזר הפרטי. חוק הברזל שלי: לא תיקנתי? לא שילמתם!"
            bulletPoints={[
              { title: "מקצועיות, אדיבות ואחריות", description: "שירות ללא תחרות בכל עבודה." },
              { title: "אחריות מקיפה", description: "אחריות 20 שנה על כל עבודה – אף אחד לא נותן לכם את זה, אני כן!" },
              { title: "עלות ביקור", description: "עלות מינימום לביקור טכנאי: 300 ש" + "ח לפני מע" + "מ" }
            ]}
            imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D9aBjeT4wtoteawQdxkJGNuudz/uploaded-1779631807455-tk52vt9m.jpg"
            imageAlt="מתקין גז מקצועי"
          />
        </div>

        <div id="features" data-section="features">
          <FeatureCardNineteen
            textboxLayout="split"
            useInvertedBackground={false}
            description="מומחיות בתיקון, התקנה ותחזוקה של מערכות גז."
            title="שירותי גז לכל מטרה"
            features={[
                { tag: "בטיחות", title: "כל סוגי מכשירי הגז", subtitle: "התקנות גז", description: "כל סוגי מכשירי הגז מטופלים במקצועיות.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D9aBjeT4wtoteawQdxkJGNuudz/uploaded-1779631807455-cxkw4nm2.jpg?_wi=2" },
                { tag: "תעשייה", title: "פתרונות לעסקים", subtitle: "מסעדות ומוסדות", description: "ניסיון רב בעבודה עם המגזר העסקי.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D9aBjeT4wtoteawQdxkJGNuudz/uploaded-1779631807455-gc9lwbci.jpg?_wi=2" }
            ]}
          />
        </div>

        <div id="contact" data-section="contact">
          <ContactCTA
            background={{ variant: "plain" }}
            useInvertedBackground={false}
            tag="צרו קשר"
            title="זקוקים לטכנאי גז מוסמך?"
            description="השירות המהיר והבטוח ביותר באזור. התקשרו או שלחו הודעה בכל עת."
            buttons={[
              { text: "חיוג מהיר ל-053-770-7216", href: "tel:0537707216" },
              { text: "וואטסאפ", href: "https://wa.me/972537707216" }
            ]}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterBase
            logoText="מתקין גז - 053-770-7216"
            columns={[{ title: "ניווט", items: [{ label: "ראשי", href: "#hero" }, { label: "צרו קשר", href: "#contact" }] }]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}