/**
 * SchemaOrg — renderiza JSON-LD estructurado en el documento.
 * Es un Server Component; el script se inyecta directamente en el HTML.
 * Google, Bing y motores de IA leen este contenido para comprender el negocio.
 */
export default function SchemaOrg({ schema }: { schema: object | object[] }) {
  const schemas = Array.isArray(schema) ? schema : [schema];
  return (
    <>
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(s, null, 0),
          }}
        />
      ))}
    </>
  );
}
