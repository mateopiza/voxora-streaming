# Button

Always uppercase, always tracked. Never sentence-case a CTA.

```jsx
<Button variant="brand" size="lg" trailingIcon={<ArrowRight/>}>CREAR MI CUENTA</Button>
<Button variant="glass" size="sm" leadingIcon={<LogIn/>}>INICIAR SESIÓN</Button>
<Button variant="dark">CONTACTAR VENTAS</Button>
<Button variant="gradient-outline">GUARDAR CONTRASEÑA</Button>
```

- `brand` is the ONLY variant with a gradient fill — reserve for one CTA per view.
- `glass` is the everyday secondary; also the login button in the header.
- `gradient-outline` is used when the CTA sits on a darker glass surface (login form reset password).
