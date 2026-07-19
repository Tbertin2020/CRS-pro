<?php
function loc_all(): void {
    $p = db()->query('SELECT * FROM provinces ORDER BY name')->fetchAll();
    $d = db()->query('SELECT * FROM districts ORDER BY name')->fetchAll();
    $s = db()->query('SELECT * FROM sectors   ORDER BY name')->fetchAll();
    $c = db()->query('SELECT * FROM cells     ORDER BY name')->fetchAll();
    json_out(['provinces'=>$p,'districts'=>$d,'sectors'=>$s,'cells'=>$c]);
}
