const imageModules = import.meta.glob<string>(
  "../assets/destinations/*.{webp,jpg,jpeg,png,JPG,JPEG,PNG}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

export function getDestinationImage(
  fileName: string,
): string {
  const imagePath = Object.keys(imageModules).find(
    (path) => path.endsWith(`/${fileName}`),
  );

  if (!imagePath) {
    throw new Error(
      `No se encontró la imagen: ${fileName}`,
    );
  }

  return imageModules[imagePath];
}