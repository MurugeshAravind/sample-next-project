export default function SomeSlugMealsPage({ params }) {
  return (
    <main>
      <div style={{ color: "white", textAlign: "center" }}>
        <h1>Some Slug Meals Page!</h1>
        <p>{params.slug}</p>
      </div>
    </main>
  );
}
