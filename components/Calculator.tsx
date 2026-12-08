'use client';

import { useState } from 'react';
import WhatsAppButton from './WhatsAppButton';
import { track } from '@/lib/track';

const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');

export default function Calculator() {
  const [leads, setLeads] = useState(300);
  const [deal, setDeal] = useState(25000);
  const [close, setClose] = useState(10);
  const [cold, setCold] = useState(20);
  const [used, setUsed] = useState(false);

  const lostLeads = Math.round(leads * (cold / 100));
  const leak = lostLeads * (close / 100) * deal;

  function touch() {
    if (!used) {
      setUsed(true);
      track('calculator_use');
    }
  }

  const Row = ({
    id, label, value, min, max, step, set, fmt,
  }: {
    id: string; label: string; value: number; min: number; max: number; step: number;
    set: (n: number) => void; fmt: (n: number) => string;
  }) => (
    <div className="calc-row">
      <label htmlFor={id}>
        {label} <b>{fmt(value)}</b>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => {
          touch();
          set(Number(e.target.value));
        }}
      />
    </div>
  );

  return (
    <div className="calc">
      <div className="calc-inputs">
        <Row id="c1" label="Leads per month" value={leads} min={50} max={3000} step={50} set={setLeads} fmt={(n) => n.toLocaleString('en-IN')} />
        <Row id="c2" label="Average deal value" value={deal} min={2000} max={300000} step={1000} set={setDeal} fmt={inr} />
        <Row id="c3" label="Your close rate" value={close} min={2} max={40} step={1} set={setClose} fmt={(n) => n + '%'} />
        <Row id="c4" label="Leads that go cold (slow reply / no follow-up)" value={cold} min={5} max={70} step={5} set={setCold} fmt={(n) => n + '%'} />
      </div>
      <div className="calc-out">
        <p>Revenue slipping away every month</p>
        <strong>{inr(leak)}</strong>
        <span>
          from ~{lostLeads.toLocaleString('en-IN')} leads that went cold. Estimate based on your own inputs.
        </span>
        <WhatsAppButton location="calculator">Plug this leak, chat with us</WhatsAppButton>
      </div>
    </div>
  );
}
