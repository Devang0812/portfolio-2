import React from "react";

import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";

const Tech = () => {
  return (
    <ul className='flex flex-row flex-wrap justify-center gap-10'>
      {technologies.map((technology) => (
        <li
          className='w-28 h-28 flex items-center justify-center rounded-full bg-tertiary p-5 transition-transform duration-300 hover:-translate-y-1'
          key={technology.name}
        >
          <img
            src={technology.icon}
            alt={technology.name}
            title={technology.name}
            loading='lazy'
            className='w-full h-full object-contain'
          />
        </li>
      ))}
    </ul>
  );
};

export default SectionWrapper(Tech, "");
