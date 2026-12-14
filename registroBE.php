
<?php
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

$nombre = trim($data['nombre'] ?? '');
$email = strtolower(trim($data['email'] ?? ''));
$password = $data['password'] ?? '';

if (strlen($nombre) < 3) {
    responder(false, 'El nombre debe tener al menos 3 caracteres', 400);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    responder(false, 'Correo electrónico no válido', 400);
}

if (strlen($password) < 6) {
    responder(false, 'La contraseña debe tener al menos 6 caracteres', 400);
}

$archivo = __DIR__ . '/data/usuarios.json';

if (!is_dir(dirname($archivo)) || !is_writable(dirname($archivo))) {
    responder(false, 'No se puede acceder a la carpeta de usuarios', 500);
}

$fp = fopen($archivo, 'c+');

if (!$fp || !flock($fp, LOCK_EX)) {
    responder(false, 'Error al acceder a los usuarios', 500);
}

rewind($fp);
$contenido = stream_get_contents($fp);
$usuarios = json_decode($contenido ?: '[]', true);

if (!is_array($usuarios)) {
    flock($fp, LOCK_UN);
    fclose($fp);
    responder(false, 'Error en el archivo de usuarios', 500);
}

foreach ($usuarios as $usuario) {
    if (($usuario['email'] ?? '') === $email) {
        flock($fp, LOCK_UN);
        fclose($fp);
        responder(false, 'Este correo ya está registrado', 409);
    }
}

$nuevoUsuario = [
    'id' => bin2hex(random_bytes(8)),
    'nombre' => $nombre,
    'email' => $email,
    'password' => password_hash($password, PASSWORD_DEFAULT)
];

$usuarios[] = $nuevoUsuario;

rewind($fp);
ftruncate($fp, 0);

$guardado = fwrite(
    $fp,
    json_encode($usuarios, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE)
);

fflush($fp);
flock($fp, LOCK_UN);
fclose($fp);

if ($guardado === false) {
    responder(false, 'No se pudo guardar el usuario', 500);
}

responder(true, 'Cuenta creada correctamente');
?>
