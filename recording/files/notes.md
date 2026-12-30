# How the clover is drawn

Each pixel sends out **one ray**. It moves until it touches a leaf.

> [!TIP]
> The distance function never overshoots, so no leaf is missed.

The color follows the angle between the light $l$ and the surface normal $n$:

$$
c = c_0 \left( 0.1 + 1.3 \max(0, n \cdot l) \right)
$$

```mermaid
graph LR
  A[Ray] --> B{Hit?}
  B -->|leaf| C[Shade]
  B -->|sky| D[Background]
  C --> E[Pixel]
  D --> E
```

| Part             | File       |
| ---------------- | ---------- |
| Leaves and stem  | `scene.c`  |
| Light and shadow | `render.c` |

- [x] Soft shadows
- [x] Reflections
- [ ] A second clover
