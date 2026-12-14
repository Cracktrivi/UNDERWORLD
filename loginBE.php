
<?php
session_start();

header('Content-Type: application/json; charset=utf-8');

function responder($success, $mensaje, $codigo = 200) {
    http_response_code($codigo);
    echo json_encode([
        'success' => $success,
        'mensaje' => $mensaje
    ]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    responder(false, 'Método no permitido', 405);
}

$data = json_decode(file_get_contents('php://input'), true);

$email = strtolower(trim($data['email'] ?? ''));
$password = $data['password'] ?? '';

$archivo = __DIR__ . '/data/usuarios.json';

if (!is_readable($archivo)) {
    responder(false, 'No se encuentra el archivo de usuarios', 500);
}

$fp = fopen($archivo, 'r');

if (!$fp || !flock($fp, LOCK_SH)) {
    responder(false, 'Error al acceder a los usuarios', 500);
}

$usuarios = json_decode(stream_get_contents($fp), true);

flock($fp, LOCK_UN);
fclose($fp);

if (!is_array($usuarios)) {
    responder(false, 'Error en el archivo de usuarios', 500);
}

$usuarioEncontrado = null;

foreach ($usuarios as $usuario) {
    if (($usuario['email'] ?? '') === $email) {
        $usuarioEncontrado = $usuario;
        break;
    }
}

if (!$usuarioEncontrado ||
    !password_verify($password, $usuarioEncontrado['password'])) {
    responder(false, 'Correo o contraseña incorrectos', 401);
}

session_regenerate_id(true);

$_SESSION['usuario'] = [
    'id' => $usuarioEncontrado['id'],
    'nombre' => $usuarioEncontrado['nombre'],
    'email' => $usuarioEncontrado['email']
];

responder(true, 'Inicio de sesión correcto');
?>
