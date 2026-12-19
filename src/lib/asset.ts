/** Path to a file in /public/img that works for both the root build and the relative (static) build. */
export const asset = (name: string) => `${import.meta.env.BASE_URL}img/${name}`;
