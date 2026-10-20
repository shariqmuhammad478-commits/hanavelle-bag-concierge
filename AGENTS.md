<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- All product, collection and FAQ data lives in src/data/*.ts; pages read from there so catalogue changes happen in one place.
- Cart state is a React context persisted to localStorage (src/context/cart.tsx); no backend yet, so orders are not stored server-side.
