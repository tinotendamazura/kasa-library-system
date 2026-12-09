import React from 'react';
import SectionHeading from '../ui/SectionHeading';
import ValueItem from './ValueItem';
import { values } from '../../data/homeContent';

const numerals = ['i', 'ii', 'iii', 'iv', 'v', 'vi'];

const Values = () => (
  <section className="section-pad">
    <div className="container-kasa grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
      <SectionHeading eyebrow="What we believe in" title="Simple values that shape everything">
        <p>
          Every gathering, resource, and conversation is built around a few core convictions that
          define KASA&rsquo;s culture.
        </p>
      </SectionHeading>
      <ol className="grid gap-x-10 md:grid-cols-2">
        {values.map((value, index) => (
          <ValueItem key={value.title} numeral={numerals[index]} {...value} />
        ))}
      </ol>
    </div>
  </section>
);

export default Values;
