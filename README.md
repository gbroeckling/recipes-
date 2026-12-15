# Recipes

Garry's recipe collection. One Markdown file per recipe.

## Layout

```
breakfast/  mains/  sides/  desserts/  baking/  drinks/
_template.md   copy this to start a new recipe
```

## Index

### Mains
- [7 Cheese Lasagna](mains/7-cheese-lasagna.md)

### Sides
- [Crispy Potato Pancakes (Latkes)](sides/potato-pancakes.md)

## Adding a recipe

```sh
cp _template.md mains/my-recipe.md
# edit, then add a line to the index above
git add . && git commit -m "Add my recipe"
```
