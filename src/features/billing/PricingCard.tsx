import React from 'react';


export const PricingCard = (props: {
  planId: string;
  price: number;
  interval: number;
  button: React.ReactNode;
  children: React.ReactNode;
}) => {
  // const t = useTranslations('PricingPlan');

  return (
    <div className="rounded-xl border border-border px-6 py-8 text-center">
      <div className="text-lg font-semibold">
        _plan_name
      </div>

      <div className="mt-3 flex items-center justify-center">
        <div className="text-5xl font-bold">
          
        </div>

        <div className="ml-1 text-muted-foreground">
          plan_interval_
        </div>
      </div>

      <div className="mt-2 text-sm text-muted-foreground">
        _plan_description
      </div>

      {props.button}

      <ul className="mt-8 space-y-3">{props.children}</ul>
    </div>
  );
};
