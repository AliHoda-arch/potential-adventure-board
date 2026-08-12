import Link from "next/link";
import {
  ArrowLeft,
  HeartHandshake,
  HandHeart,
  Search,
  BriefcaseBusiness,
  Users,
  Megaphone,
  ShieldCheck,
} from "lucide-react";

export const metadata = {
  title: "About Dastgeer | Ek Haath Madad Ka",
  description:
    "Learn about Dastgeer, a community-focused platform run by Al-Soharward Welfare Trust.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      {/* Header */}
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-5">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50">
              <HeartHandshake className="h-6 w-6 text-emerald-700" />
            </div>

            <div>
              <p className="text-lg font-bold tracking-wide text-emerald-800">
                DASTGEER
              </p>

              <p className="text-[10px] font-medium text-stone-500 sm:text-xs">
                Ek Haath Madad Ka
              </p>
            </div>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-700 transition hover:bg-stone-100"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 text-center sm:px-5 sm:py-20">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
            <HandHeart className="h-8 w-8 text-emerald-700" />
          </div>

          <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
            About Dastgeer
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-5xl">
            Ek Haath Madad Ka,
            <br />
            <span className="text-emerald-700">Ek Kadam Behtar Kal Ki Aur</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-stone-600 sm:text-lg">
            One Hand of Help, One Step Towards a Better Tomorrow.
          </p>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-stone-500">
            A community-focused platform run by{" "}
            <strong className="text-stone-700">
              Al-Soharward Welfare Trust
            </strong>
            .
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-5 sm:py-16">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">About Dastgeer</h2>

          <div className="mt-6 space-y-5 text-sm leading-7 text-stone-700 sm:text-base">
            <p>
              <strong className="text-stone-900">Dastgeer</strong> is a
              community-focused platform run by{" "}
              <strong className="text-stone-900">
                Al-Soharward Welfare Trust
              </strong>
              , created with a simple purpose — to connect people who want to
              help with those who need help.
            </p>

            <p>
              Our aim is to build a platform where members of the community can
              come together, share opportunities, access useful services, and
              support one another — completely free of cost.
            </p>
          </div>
        </div>
      </section>

      {/* Giver & Seeker */}
      <section className="bg-white border-y border-stone-200">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-5 sm:py-16">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
              Our Community
            </p>

            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              A Platform for Givers & Seekers
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-stone-600 sm:text-base">
              Dastgeer brings together two important sides of the community —
              people who have something to offer and people who are looking for
              help, opportunities or useful information.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {/* Giver */}
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-6 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
                <HandHeart className="h-6 w-6 text-emerald-700" />
              </div>

              <h3 className="mt-5 text-xl font-bold">Giver</h3>

              <p className="mt-1 text-sm font-medium text-emerald-700">
                मदद / अवसर देने वाला
              </p>

              <p className="mt-4 text-sm leading-7 text-stone-600 sm:text-base">
                Individuals, businesses, organizations and community members who
                have something to offer. They can share job opportunities,
                services, assistance, useful information, or other opportunities
                that may benefit someone in the community.
              </p>
            </div>

            {/* Seeker */}
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-6 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
                <Search className="h-6 w-6 text-emerald-700" />
              </div>

              <h3 className="mt-5 text-xl font-bold">Seeker</h3>

              <p className="mt-1 text-sm font-medium text-emerald-700">
                मदद / अवसर तलाशने वाला
              </p>

              <p className="mt-4 text-sm leading-7 text-stone-600 sm:text-base">
                Individuals looking for opportunities, jobs, services,
                assistance, or information. They can explore available
                opportunities and, where applicable, post their requirements or
                ask for help through the platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What can you find */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-5 sm:py-16">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
            Explore
          </p>

          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            What Can You Find on Dastgeer?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-stone-600 sm:text-base">
            The platform is designed to share useful, day-to-day community
            information and opportunities.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <InfoCard
            icon={<BriefcaseBusiness className="h-5 w-5" />}
            title="Jobs & Employment"
            description="Job opportunities and employment-related information."
          />

          <InfoCard
            icon={<Users className="h-5 w-5" />}
            title="Services"
            description="People offering or seeking various services."
          />

          <InfoCard
            icon={<HandHeart className="h-5 w-5" />}
            title="Community Assistance"
            description="Community assistance, support and opportunities to help others."
          />

          <InfoCard
            icon={<Megaphone className="h-5 w-5" />}
            title="Opportunities & Announcements"
            description="Useful opportunities, announcements and information."
          />

          <InfoCard
            icon={<ShieldCheck className="h-5 w-5" />}
            title="Useful Information"
            description="Information shared for the benefit of the community."
          />

          <InfoCard
            icon={<HeartHandshake className="h-5 w-5" />}
            title="Community Initiatives"
            description="Other useful services and initiatives that help connect people."
          />
        </div>
      </section>

      {/* Vision */}
      <section className="bg-emerald-900 text-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-5 sm:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-300">
            Our Vision
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Connecting the right people at the right time.
          </h2>

          <div className="mt-8 max-w-3xl space-y-5 text-sm leading-7 text-emerald-50 sm:text-base">
            <p>
              We believe that a stronger community is built when people help
              each other.
            </p>

            <p>
              Sometimes, someone has an opportunity but cannot find the right
              person. At the same time, someone else may be looking for exactly
              that opportunity. Dastgeer aims to bridge this gap.
            </p>

            <p>
              Our vision is to create a simple, accessible and trustworthy
              community platform where help can reach the right person at the
              right time.
            </p>
          </div>
        </div>
      </section>

      {/* Free for community */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-5 sm:py-16">
        <div className="grid gap-8 sm:grid-cols-2 sm:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
              Free for Everyone
            </p>

            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Free for the Community
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-7 text-stone-600 sm:text-base">
            <p>
              Dastgeer is intended to provide these community services free of
              cost. Our focus is not simply to create a website, but to create a
              useful platform that can benefit people in their everyday lives.
            </p>

            <p>
              The platform will be regularly updated with new opportunities,
              services, announcements and community information.
            </p>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="border-t border-stone-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-5 sm:py-16">
          <div className="rounded-2xl bg-stone-50 p-6 sm:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
              Al-Soharward Welfare Trust
            </p>

            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Our Commitment
            </h2>

            <div className="mt-6 space-y-5 text-sm leading-7 text-stone-700 sm:text-base">
              <p>
                Dastgeer is an initiative of{" "}
                <strong>Al-Soharward Welfare Trust</strong>. We aim to
                continuously develop the platform based on the needs of the
                community and encourage people to participate by sharing genuine
                opportunities and useful information.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-5 sm:py-20">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50">
            <HeartHandshake className="h-7 w-7 text-emerald-700" />
          </div>

          <p className="mx-auto mt-6 max-w-xl text-lg font-semibold leading-8 text-stone-800 sm:text-xl">
            If you can help someone, share it.
            <br />
            If you need help, ask for it.
          </p>

          <p className="mt-5 text-base font-medium text-emerald-700 sm:text-lg">
            Together, we can take one step towards a better tomorrow.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="rounded-lg bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              Explore Opportunities
            </Link>
          </div>

          <div className="mt-12 border-t border-stone-200 pt-8">
            <p className="text-xl font-bold tracking-wide text-emerald-800">
              DASTGEER
            </p>

            <p className="mt-2 text-sm italic text-stone-500">
              Ek Haath Madad Ka, Ek Kadam Behtar Kal Ki Aur
            </p>

            <p className="mt-3 text-xs text-stone-400">
              An initiative of Al-Soharward Welfare Trust
            </p>
          </div>
        </div>
      </section>

      {/* Hindi Section */}
      <section className="border-t border-stone-200 bg-stone-100">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-5 sm:py-20">
          <div className="mb-10 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
              हिंदी
            </p>

            <h2 className="mt-2 text-3xl font-bold">हमारे बारे में</h2>

            <p className="mt-3 text-lg font-semibold text-emerald-700">
              दस्तगीर — एक हाथ मदद का, एक कदम बेहतर कल की ओर
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-10">
            <div className="space-y-8 text-left">
              <HindiSection title="दस्तगीर के बारे में">
                <p>
                  दस्तगीर एक समुदाय-केंद्रित प्लेटफ़ॉर्म है, जिसे
                  <strong> अल-सोहरवर्दी वेलफेयर ट्रस्ट </strong>
                  (Al-Soharward Welfare Trust) द्वारा संचालित किया जाता है।
                </p>

                <p>
                  इस प्लेटफ़ॉर्म का उद्देश्य एक ऐसा माध्यम तैयार करना है जहाँ
                  मदद करने वाले और मदद की आवश्यकता रखने वाले लोग एक-दूसरे से
                  जुड़ सकें, अवसर साझा कर सकें और एक-दूसरे की सहायता कर सकें —
                  बिल्कुल निःशुल्क।
                </p>
              </HindiSection>

              <HindiSection title="मदद करने वालों और मदद चाहने वालों के लिए एक मंच">
                <p>
                  दस्तगीर पर समुदाय के दो महत्वपूर्ण पक्ष एक साथ जुड़ते हैं:
                </p>

                <p>
                  <strong>Giver (मदद/अवसर देने वाला)</strong> — कोई व्यक्ति,
                  व्यवसाय, संस्था या समुदाय का सदस्य जो किसी को अवसर या सहायता
                  देना चाहता है। वह नौकरी की जानकारी, विभिन्न सेवाएँ, सहायता,
                  उपयोगी जानकारी या अन्य अवसर यहाँ साझा कर सकता है।
                </p>

                <p>
                  <strong>Seeker (मदद/अवसर तलाशने वाला)</strong> — ऐसा व्यक्ति
                  जिसे नौकरी, किसी सेवा, सहायता, अवसर या जानकारी की आवश्यकता है।
                  वह उपलब्ध अवसरों और सेवाओं को देख सकता है और आवश्यकता होने पर
                  अपनी जरूरत भी इस प्लेटफ़ॉर्म के माध्यम से साझा कर सकता है।
                </p>
              </HindiSection>

              <HindiSection title="दस्तगीर पर क्या मिलेगा?">
                <p>
                  इस प्लेटफ़ॉर्म पर समुदाय के लिए उपयोगी रोज़मर्रा की जानकारी और
                  अवसर साझा किए जाएंगे, जैसे:
                </p>

                <ul className="list-disc space-y-2 pr-6">
                  <li>नौकरी और रोजगार से संबंधित अवसर</li>
                  <li>विभिन्न सेवाएँ देने और लेने के अवसर</li>
                  <li>समुदाय के लिए सहायता और सहयोग</li>
                  <li>उपयोगी अवसर एवं घोषणाएँ</li>
                  <li>
                    समुदाय के हित में साझा की जाने वाली महत्वपूर्ण जानकारी
                  </li>
                  <li>अन्य उपयोगी सेवाएँ और सामुदायिक पहल</li>
                </ul>
              </HindiSection>

              <HindiSection title="हमारा उद्देश्य">
                <p>
                  हमारा विश्वास है कि एक मजबूत समुदाय वही है जहाँ लोग एक-दूसरे
                  की मदद के लिए आगे आते हैं।
                </p>

                <p>
                  कई बार किसी व्यक्ति के पास कोई अवसर होता है, लेकिन उसे सही
                  व्यक्ति नहीं मिल पाता। वहीं दूसरी ओर, कोई व्यक्ति उसी अवसर की
                  तलाश में होता है।
                </p>

                <p>
                  दस्तगीर का उद्देश्य इन दोनों के बीच की दूरी को कम करना है।
                </p>

                <p>
                  हम एक ऐसा सरल, उपयोगी और भरोसेमंद प्लेटफ़ॉर्म बनाना चाहते हैं
                  जहाँ सही जानकारी और अवसर सही व्यक्ति तक पहुँच सके।
                </p>
              </HindiSection>

              <HindiSection title="समुदाय के लिए निःशुल्क सेवा">
                <p>
                  दस्तगीर का उद्देश्य समुदाय को ये सेवाएँ निःशुल्क उपलब्ध कराना
                  है।
                </p>

                <p>
                  हमारा प्रयास केवल एक वेबसाइट बनाना नहीं है, बल्कि ऐसा
                  प्लेटफ़ॉर्म तैयार करना है जो लोगों की रोज़मर्रा की जरूरतों में
                  वास्तव में उपयोगी साबित हो।
                </p>

                <p>
                  इस प्लेटफ़ॉर्म पर समय-समय पर नई नौकरियाँ, सेवाएँ, अवसर,
                  घोषणाएँ और समुदाय से जुड़ी उपयोगी जानकारी अपडेट की जाएगी।
                </p>
              </HindiSection>

              <HindiSection title="हमारी प्रतिबद्धता">
                <p>
                  दस्तगीर, अल-सोहरवर्दी वेलफेयर ट्रस्ट की एक पहल है। हमारा
                  प्रयास है कि समुदाय की आवश्यकताओं के अनुसार इस प्लेटफ़ॉर्म को
                  लगातार बेहतर बनाया जाए और लोगों को इसमें भाग लेने के लिए
                  प्रोत्साहित किया जाए।
                </p>
              </HindiSection>

              <div className="border-t border-stone-200 pt-8">
                <p className="text-lg font-bold text-emerald-800">
                  अगर आप किसी की मदद कर सकते हैं, तो जानकारी साझा करें।
                </p>

                <p className="mt-2 text-lg font-bold text-emerald-800">
                  अगर आपको मदद की जरूरत है, तो अपनी जरूरत बताएं।
                </p>

                <p className="mt-4 text-lg font-semibold text-stone-700">
                  मिलकर एक बेहतर कल की ओर एक कदम बढ़ाएं।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* Reusable information card */

function InfoCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-4 rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
        {icon}
      </div>

      <div>
        <h3 className="font-bold text-stone-900">{title}</h3>

        <p className="mt-1 text-sm leading-6 text-stone-600">{description}</p>
      </div>
    </div>
  );
}

/* Hindi section */

function HindiSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h3 className="text-xl font-bold text-stone-900">{title}</h3>

      <div className="mt-4 space-y-4 text-sm leading-8 text-stone-700 sm:text-base">
        {children}
      </div>
    </section>
  );
}
