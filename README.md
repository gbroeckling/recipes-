# Recipes

Garry's recipe collection. One Markdown file per recipe.

## Cook from them

**[Open the Recipe Box](https://gbroeckling.github.io/recipes-/)** to search the recipes and tick off ingredients as you go. On a phone, its first button puts it on your Home screen.

The page (`index.html`) reads the index below and each recipe file, so a new recipe shows up there once it's in the index.

## Layout

```
breakfast/  mains/  sides/  desserts/  baking/  drinks/
_template.md   copy this to start a new recipe
```

## Index

### Mains
- [7 Cheese Lasagna](mains/7-cheese-lasagna.md)
- [2 Pan Lasagna](mains/2-pan-lasagna.md)

### Sides
- [Crispy Potato Pancakes (Latkes)](sides/potato-pancakes.md)

## Adding a recipe

```sh
cp _template.md mains/my-recipe.md
# edit, then add a line to the index above
git add . && git commit -m "Add my recipe"
```
