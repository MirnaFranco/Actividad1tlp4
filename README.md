Las diferencias que encontre entre usar funciones constructoras con prototype y usar class son:
 ## Sintaxis y legibilidad
Prototipos : Sintaxis más compleja con constructores de funciones.
Clases : más legibles y estructuradas, lo que hace que el código sea más fácil de entender.

## Rendimiento
Tanto los prototipos como las clases utilizan el mismo modelo de herencia subyacente basado en prototipos.
No existe diferencia significativa de rendimiento entre ellos.

## Flexibilidad
Los prototipos permiten la adición dinámica de métodos después de la creación del objeto.
Las clases son más rígidas pero mantienen la estructura y la consistencia.

## Herencia
Los prototipos utilizan encadenamiento explícito ( Object.create()o __proto__).
Las clases admiten extendspalabras clave para una herencia clara y directa.

Ventaja de class: mejor legibilidad, encapsulamiento (con #), y orden.

## Las ventajas de usar getters y setters son:

Permiten encapsular el acceso a propiedades privadas.
Permiten validaciones antes de asignar valores.
Permiten que una propiedad parezca pública pero esté controlada.
Mejoran el control del estado interno del objeto.

Los problemas que pueden surgir al modificar prototipos nativos como String son:
Puede romper código existente o librerías externas que dependan del comportamiento original.

Conflictos de nombre si otra librería también extiende String.prototype.

Compromete la estabilidad y compatibilidad del código a largo plazo.

Puede generar errores difíciles de depurar.

## Teniendo en cuenta un objeto personPrototype que contiene un método greet, las diferencias que encontre entre asignar ese método directamente al prototype de una función constructora o usar Object.assign son:

prototype.metodo =  más controlado, uno por uno.

Object.assign: permite copiar varios métodos al mismo tiempo, útil para composición.

Object.assign es útil si tenés un personPrototype reutilizable.