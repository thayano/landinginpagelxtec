export const CTABanner = (props: {
  title: string;
  description: string;
  buttons: React.ReactNode;
}) => (
  <div className="rounded-xl px-6 py-10 text-center">
    <div className="text-center text-4xl font-bold tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-6xl">
      {props.title}!
    </div>

    <div className="mt-6 text-2xl md:text-4xl font-bold text-gray-200">
      {props.description}
    </div>

    <div className="mt-6">{props.buttons}</div>
  </div>
);
