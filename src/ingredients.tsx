"use client";
import { Food } from "./food";
import { Recipe, amount } from "./data/recipes";
import { toggle, useLocal } from "./shared";
export function Ingredients({ r }: { r: Recipe }) {
  const [scale, set] = useLocal("scale" + r.slug, 1),
    [checked, check] = useLocal<number[]>("check" + r.slug, []);
  return (
    <>
      <div className="row">
        <strong>{scale * r.serves} porsi</strong>
        <div className="choices">
          {[1, 2, 3].map((n) => (
            <button key={n} onClick={() => set(n)} aria-pressed={scale === n}>
              {n}×
            </button>
          ))}
        </div>
      </div>
      {r.ingredients.map((x, i) => (
        <div key={i}>
          {x.group !== r.ingredients[i - 1]?.group && <h4>{x.group}</h4>}
          <div className="foodRow">
            <Food name={x.name} />
            <label className="line">
              <input
                type="checkbox"
                checked={checked.includes(i)}
                onChange={() => check(toggle(checked, i))}
              />
              <span>{x.name}</span>
              <b>{amount(x, scale)}</b>
            </label>
          </div>
        </div>
      ))}
    </>
  );
}
