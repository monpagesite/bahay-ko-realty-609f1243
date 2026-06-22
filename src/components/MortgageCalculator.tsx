import React, { useState, useEffect, useRef } from 'react';
import { Calculator } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const MortgageCalculator: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [propertyPrice, setPropertyPrice] = useState(8500000);
  const [downPayment, setDownPayment] = useState(20);
  const [loanTerm, setLoanTerm] = useState(20);
  const [interestRate, setInterestRate] = useState(6.5);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target.querySelector('.calculator-content');
            if (element) {
              element.classList.add('reveal');
            }
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Calculate mortgage
  const loanAmount = propertyPrice * (1 - downPayment / 100);
  const monthlyRate = interestRate / 100 / 12;
  const numPayments = loanTerm * 12;
  const monthlyPayment =
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
    (Math.pow(1 + monthlyRate, numPayments) - 1);
  const totalPayment = monthlyPayment * numPayments;
  const totalInterest = totalPayment - loanAmount;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="calculator"
      ref={sectionRef}
      className="bg-white py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-wide text-accent mb-3">
            {siteContent.calculator.overline}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
            {siteContent.calculator.headline}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.calculator.subtext}
          </p>
        </div>

        {/* Calculator */}
        <div className="calculator-content opacity-0 translate-y-8 transition-all duration-600 max-w-4xl mx-auto bg-surface border border-border rounded-2xl p-8 md:p-10 mt-12">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left: Inputs */}
            <div className="space-y-6">
              {/* Property Price */}
              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  {siteContent.calculator.labels.propertyPrice}
                </label>
                <input
                  type="number"
                  value={propertyPrice}
                  onChange={(e) => setPropertyPrice(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-white text-text focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <input
                  type="range"
                  min="1000000"
                  max="50000000"
                  step="100000"
                  value={propertyPrice}
                  onChange={(e) => setPropertyPrice(Number(e.target.value))}
                  className="w-full mt-2 accent-accent"
                />
              </div>

              {/* Down Payment */}
              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  {siteContent.calculator.labels.downPayment}: {downPayment}%
                </label>
                <input
                  type="range"
                  min="10"
                  max="50"
                  step="5"
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value))}
                  className="w-full accent-accent"
                />
              </div>

              {/* Loan Term */}
              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  {siteContent.calculator.labels.loanTerm}: {loanTerm} years
                </label>
                <input
                  type="range"
                  min="5"
                  max="30"
                  step="5"
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(Number(e.target.value))}
                  className="w-full accent-accent"
                />
              </div>

              {/* Interest Rate */}
              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  {siteContent.calculator.labels.interestRate}: {interestRate}%
                </label>
                <input
                  type="range"
                  min="4"
                  max="12"
                  step="0.5"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full accent-accent"
                />
              </div>
            </div>

            {/* Right: Results */}
            <div className="bg-primary rounded-xl p-8 text-white space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <Calculator size={24} className="text-accent" />
                </div>
                <h3 className="text-2xl font-bold">Results</h3>
              </div>

              <div className="space-y-4">
                <div className="border-b border-white/20 pb-4">
                  <p className="text-sm text-white/70 mb-1">
                    {siteContent.calculator.labels.monthlyPayment}
                  </p>
                  <p className="text-4xl font-bold text-accent">
                    {formatCurrency(monthlyPayment)}
                  </p>
                </div>

                <div className="border-b border-white/20 pb-4">
                  <p className="text-sm text-white/70 mb-1">
                    {siteContent.calculator.labels.totalInterest}
                  </p>
                  <p className="text-2xl font-semibold">
                    {formatCurrency(totalInterest)}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-white/70 mb-1">
                    {siteContent.calculator.labels.totalPayment}
                  </p>
                  <p className="text-2xl font-semibold">
                    {formatCurrency(totalPayment)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA and Disclaimer */}
          <div className="mt-8 pt-8 border-t border-border">
            <button
              onClick={scrollToContact}
              className="w-full md:w-auto bg-accent text-white px-8 py-4 rounded-full font-medium hover:bg-opacity-90 hover:shadow-lg transition-all duration-300 mb-4"
            >
              {siteContent.calculator.cta}
            </button>
            <p className="text-sm text-text-muted italic">
              {siteContent.calculator.disclaimer}
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .calculator-content.reveal {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
};
