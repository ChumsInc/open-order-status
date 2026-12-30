<?php

use chums\ui\WebUI2;
use chums\user\Groups;

require_once ("autoload.inc.php");

$ui = new WebUI2([
    'requiredRoles' => [Groups::PRODUCTION, Groups::CS, Groups::IMPRINT, Groups::SALES],
    'bodyClassName' => 'container-fluid',
    'title' => "Open Order Status",
    'contentFile' => 'body.inc.php',
    "description" => 'Sage 100 2026'
]);

$ui->addCSS('dist/styles.css')
    ->addViteManifest()
    ->render();
