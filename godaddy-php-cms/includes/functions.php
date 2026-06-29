<?php
function get_page_data($page_name) {
    $file = __DIR__ . "/../data/{$page_name}.json";
    if (file_exists($file)) {
        $json = file_get_contents($file);
        return json_decode($json, true);
    }
    return [];
}
?>
