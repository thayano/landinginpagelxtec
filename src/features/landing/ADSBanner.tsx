export const ADSBanner = (props: {
  title: string;
  description: string;
  buttons: React.ReactNode;
}) => (
  <section className="border-t">
    <div className="container flex flex-col items-center gap-4 py-24 text-center md:py-32">
      <h2 className="text-3xl font-bold leading-[1.1] sm:text-3xl md:text-5xl">
        {props.title}
      </h2>
      <p className="max-w-2xl leading-normal text-muted-foreground sm:text-xl sm:leading-8">
        {props.description}
      </p>
      {props.buttons}
    </div>
  </section>
);
