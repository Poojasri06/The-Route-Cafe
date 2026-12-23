const photo = (file: string, alt: string) => ({ url: `${import.meta.env.BASE_URL}img/photos/${file}.jpg`, alt });

export const interior = [
  photo("counter", "Counter and dining area"),
  photo("seating", "Indoor seating"),
  photo("lounge", "Massage chairs in the relax corner"),
];

export const gallery = [...interior, photo("brownie", "Brownie with ice cream")];
