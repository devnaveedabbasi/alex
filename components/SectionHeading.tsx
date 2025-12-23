import React from "react";

interface Props {
  badge: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

const SectionHeading: React.FC<Props> = ({
  badge,
  title,
  subtitle,
  centered = false,
}) => {
  return (
    <div
      className={`mb-16 ${
        centered ? "text-center max-w-4xl mx-auto" : "max-w-2xl"
      }`}
      data-aos="fade-up"
    >
      <div
        className={`flex items-center space-x-4 mb-6 ${
          centered ? "justify-center" : ""
        }`}
      >
        <div className="h-[1px] w-8 bg-brand-accent/50" />
        <span className="text-xs font-black uppercase tracking-[0.4em] text-brand-accent">
          {badge}
        </span>
      </div>
      <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 tracking-tight leading-[1.1]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg md:text-xl text-zinc-500 leading-relaxed font-light">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
