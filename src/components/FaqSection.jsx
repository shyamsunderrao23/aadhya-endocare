import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'

const FAQ_CATEGORIES = [
  {
    id: 'diabetes',
    label: 'Advanced Diabetes & Insulin Care',
    items: [
      {
        q: 'What does an Advanced Diabetes & Insulin Care consultation include?',
        a: 'We review your HbA1c, fasting and post-meal glucose logs, CGM trends, current medications, and screen for nerve, kidney, or eye risks to create a clear, personalized glycemic plan.',
      },
      {
        q: 'Do I need to fast before my first diabetes visit?',
        a: 'If you already have recent fasting and post-meal blood sugar or HbA1c reports from the past 2–4 weeks, you do not need to fast. Simply bring your latest reports and current medication list.',
      },
      {
        q: 'Can insulin doses be simplified or adjusted safely?',
        a: 'Yes. Dr. Yavasani N Krishna Reddy tailors insulin timing and dosing around your meals and daily schedule to minimize hypoglycemia while keeping blood sugars steady.',
      },
      {
        q: 'Do you support Continuous Glucose Monitoring (CGM)?',
        a: 'Yes. We interpret CGM graphs and time-in-range metrics to fine-tune both oral therapies and insulin regimens with precision.',
      },
    ],
  },
  {
    id: 'thyroid',
    label: 'Thyroid Disorders',
    items: [
      {
        q: 'When should I see an endocrinologist for thyroid issues?',
        a: 'If your TSH remains unstable despite medication, during pregnancy planning, or if you notice thyroid nodules, unexplained fatigue, or weight changes, a DM Endocrinology review is recommended.',
      },
      {
        q: 'Do you manage both hypothyroidism and hyperthyroidism?',
        a: 'Yes. We evaluate autoimmune thyroiditis, Graves’ disease, thyroid nodules, and subclinical thyroid imbalances with targeted lab and ultrasound correlation.',
      },
      {
        q: 'Is pregnancy-related thyroid care available?',
        a: 'Yes. Trimester-specific thyroid monitoring is provided to keep both mother and baby healthy throughout pregnancy and postpartum.',
      },
      {
        q: 'How often should thyroid levels be rechecked?',
        a: 'After any dose adjustment, TSH and Free T4 are typically reviewed in 6–8 weeks, then spaced out once your levels are steady.',
      },
    ],
  },
  {
    id: 'obesity',
    label: 'Obesity & Weight Management',
    items: [
      {
        q: 'How is medical weight management different from regular dieting?',
        a: 'We look for underlying hormonal and metabolic drivers such as insulin resistance, thyroid imbalance, or cortisol issues—treating the root cause rather than relying on crash diets.',
      },
      {
        q: 'What tests are done before starting a weight program?',
        a: 'Depending on your history, we evaluate fasting insulin, HbA1c, lipid profile, thyroid function, and body composition to build a safe, sustainable plan.',
      },
      {
        q: 'Are medical therapies available when lifestyle alone isn’t enough?',
        a: 'Yes. When clinically appropriate, evidence-based metabolic therapies are combined with practical nutrition and activity guidance.',
      },
      {
        q: 'How long does it take to see steady, healthy results?',
        a: 'Most patients notice improved energy and steady fat loss within the first 4–8 weeks, with regular follow-ups to protect muscle mass and metabolic health.',
      },
    ],
  },
  {
    id: 'growth',
    label: 'Growth & Puberty Disorders',
    items: [
      {
        q: 'When should parents consult an endocrinologist for a child’s height?',
        a: 'If a child is consistently shorter than peers, dropping across growth percentiles, or growing less than 4–5 cm per year, an early growth evaluation is helpful.',
      },
      {
        q: 'Do you evaluate early or delayed puberty?',
        a: 'Yes. We assess precocious (early) puberty and delayed puberty using bone-age X-rays and targeted hormone testing with gentle, family-centered guidance.',
      },
      {
        q: 'What should we bring to a pediatric growth consultation?',
        a: 'Please bring previous height/weight school or clinic records, parents’ heights, and any prior blood tests or X-rays.',
      },
      {
        q: 'Are childhood thyroid and bone health issues also treated?',
        a: 'Yes. Pediatric thyroid disorders, vitamin D/calcium imbalances, and childhood obesity are all evaluated here.',
      },
    ],
  },
  {
    id: 'pituitary',
    label: 'Pituitary & Adrenal Disorders',
    items: [
      {
        q: 'What pituitary and adrenal conditions are treated at Aadhya Endocare?',
        a: 'We manage prolactinomas, pituitary hormone deficiencies, Cushing’s syndrome, adrenal insufficiency, pheochromocytoma, and secondary endocrine hypertension.',
      },
      {
        q: 'Do these conditions require specialized hormone testing?',
        a: 'Yes. Dynamic stimulation or suppression hormone tests and targeted MRI/CT correlation are guided directly by Dr. Yavasani N Krishna Reddy.',
      },
      {
        q: 'Can you review prior pituitary or adrenal scan reports?',
        a: 'Yes. Bring your MRI, CT, and lab reports for a detailed second opinion and structured long-term hormone replacement or monitoring plan.',
      },
      {
        q: 'Are calcium and parathyroid disorders also covered?',
        a: 'Yes. Hyperparathyroidism, recurrent kidney stones from calcium imbalance, and osteoporosis are evaluated as part of complex endocrine care.',
      },
    ],
  },
  {
    id: 'pcos',
    label: 'PMOS / PCOS',
    items: [
      {
        q: 'How is PCOS / PMOS treated at Aadhya Endocare?',
        a: 'We address the root hormonal and insulin-resistance drivers behind irregular cycles, acne, unwanted hair growth, and weight gain.',
      },
      {
        q: 'Is PCOS only treated with birth control pills?',
        a: 'No. Treatment is individualized around your goals—focusing on insulin sensitivity, metabolic balance, nutrition, and targeted hormonal support.',
      },
      {
        q: 'Can PCOS affect future fertility or long-term diabetes risk?',
        a: 'Early endocrine management helps restore regular ovulation and significantly lowers long-term risks of type 2 diabetes and metabolic syndrome.',
      },
      {
        q: 'How soon do symptoms start improving?',
        a: 'Cycle regularity, energy, and metabolic markers typically begin improving within 6–12 weeks of consistent, guided care.',
      },
    ],
  },
]

export default function FaqSection({ onBookClick }) {
  const [activeCat, setActiveCat] = useState('diabetes')
  const [openIndex, setOpenIndex] = useState(0)

  const currentCategory =
    FAQ_CATEGORIES.find((cat) => cat.id === activeCat) || FAQ_CATEGORIES[0]

  const handleCategoryChange = (catId) => {
    setActiveCat(catId)
    setOpenIndex(0)
  }

  return (
    <section id="faq" className="bg-[#FAF8F5] py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Heading + Bottom Callout Card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#159F98]" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#159F98]">
                  FAQ
                </span>
              </div>

              <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-normal tracking-tight text-[#170D3E] leading-[1.08]">
                Have questions?
                <br />
                We&apos;re here to help
              </h2>
            </div>

            {/* Bottom-Left Still Have Questions Card */}
            <div className="rounded-2xl bg-white p-6 sm:p-7 shadow-xs">
              <h3 className="text-sm sm:text-base font-semibold text-[#170D3E]">
                Still have questions?
              </h3>
              <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#4A4660]">
                Our care team is happy to answer your questions and help you book the right
                consultation whenever you need us.
              </p>
              <button
                type="button"
                onClick={onBookClick}
                className="mt-5 rounded-full bg-[#159F98] hover:bg-[#10857F] px-5 py-2.5 text-xs font-semibold text-white transition cursor-pointer"
              >
                Book appointment
              </button>
            </div>
          </div>

          {/* Right Column: All 6 Service Tabs + Accordion Items */}
          <div className="lg:col-span-7">
            {/* Service Filter Pills (hidden on mobile, visible on md+) */}
            <div className="hidden md:flex flex-wrap gap-2">
              {FAQ_CATEGORIES.map((cat) => {
                const isActive = cat.id === activeCat
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                      isActive
                        ? 'bg-[#159F98] text-white shadow-xs'
                        : 'bg-white text-[#170D3E]/80 hover:text-[#159F98]'
                    }`}
                  >
                    {cat.label}
                  </button>
                )
              })}
            </div>

            {/* Accordion List */}
            <div className="mt-5 space-y-3">
              {currentCategory.items.map((item, idx) => {
                const isOpen = openIndex === idx
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-xl bg-white shadow-2xs transition"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      className="flex w-full items-center gap-3.5 px-5 py-4 text-left cursor-pointer"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#159F98] text-white">
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-[#170D3E]">
                        {item.q}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-4 pl-[3.6rem] text-xs sm:text-[13px] leading-relaxed text-[#4A4660]">
                        {item.a}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
