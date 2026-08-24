#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import inquirer from 'inquirer';
import chalk from 'chalk';
import ora from 'ora';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SKILLS_DIR = path.join(__dirname, 'skills');

// Skill catalog: category + one-line description for each pipeline.
// The interactive picker and the `list`/`add` commands all read from here so
// the CLI stays in sync with what actually ships in ./skills.
const SKILLS = [
    { name: 'awwwards-hero', category: 'Frontend', description: 'Cinematic & spatial hero sections. Massive typography, tight palette, zero-slop layouts.' },
    { name: 'awwwards-sections', category: 'Frontend', description: 'Pricing cards, bento grids, and footers that match the hero aesthetic.' },
    { name: 'pixel-perfect', category: 'Frontend', description: 'Strict image-to-code replication. Every font, color, and spacing matched.' },
    { name: 'awwwards-motion', category: 'Animations', description: 'GSAP / spring-physics motion. Scroll reveals, kinetic typography, fluid micro-interactions.' },
    { name: 'imagegen-frontend', category: 'Image Generation', description: 'Awwwards-tier images, editorial photography, and textures to feed your other skills.' },
    { name: 'brandkit-gen', category: 'Image Generation', description: 'Cohesive brandkits and logo systems before building the UI.' },
    { name: 'visual-redesign', category: 'Redesign', description: 'Non-destructive React CSS surgery. Redesign the look without touching the JS.' },
];

const BANNER = chalk.magenta.bold(`
██╗   ██╗██╗██████╗ ███████╗██████╗ ██╗   ██╗██████╗ ██████╗
██║   ██║██║██╔══██╗██╔════╝██╔════╝██║   ██║██╔══██╗██╔══██╗
██║   ██║██║██████╔╝█████╗  ██║     ██║   ██║██████╔╝██████╔╝
╚██╗ ██╔╝██║██╔══██╗██╔══╝  ██║     ██║   ██║██╔══██╗██╔══██╗
 ╚████╔╝ ██║██████╔╝███████╗╚██████╗╚██████╔╝██║  ██║██████╔╝
  ╚═══╝  ╚═╝╚═════╝ ╚══════╝ ╚═════╝ ╚═════╝ ╚═╝  ╚═╝╚═════╝
`);

function printBanner() {
    console.log(BANNER);
    console.log(chalk.gray('The Anti-Slop Skills | by Lohit\n'));
}

function findSkill(name) {
    return SKILLS.find((s) => s.name === name);
}

// Copy a single skill's SKILL.md into the user's project at
// .agents/skills/<skill>/SKILL.md. Returns the destination path.
function installSkill(name) {
    const source = path.join(SKILLS_DIR, name, 'SKILL.md');
    if (!fs.existsSync(source)) {
        throw new Error(`Source file not found for "${name}".`);
    }
    const targetDir = path.join(process.cwd(), '.agents', 'skills', name);
    fs.mkdirSync(targetDir, { recursive: true });
    const target = path.join(targetDir, 'SKILL.md');
    fs.writeFileSync(target, fs.readFileSync(source, 'utf8'));
    return target;
}

function commandList() {
    printBanner();
    console.log(chalk.white.bold('Available pipelines:\n'));

    const byCategory = SKILLS.reduce((acc, skill) => {
        (acc[skill.category] ||= []).push(skill);
        return acc;
    }, {});

    for (const [category, skills] of Object.entries(byCategory)) {
        console.log(chalk.yellow.bold(`  ${category}`));
        for (const skill of skills) {
            console.log(`    ${chalk.green(skill.name.padEnd(20))} ${chalk.gray(skill.description)}`);
        }
        console.log('');
    }

    console.log(chalk.gray('Install one with: ') + chalk.cyan('npx vibecurb-cli add <skill>'));
    console.log('');
}

function commandAdd(names) {
    printBanner();

    if (names.length === 0) {
        console.log(chalk.red('[-] No skill specified.'));
        console.log(chalk.gray('    Usage: ') + chalk.cyan('npx vibecurb-cli add <skill> [...more]'));
        console.log(chalk.gray('    See all skills: ') + chalk.cyan('npx vibecurb-cli list'));
        process.exit(1);
    }

    const unknown = names.filter((n) => !findSkill(n));
    if (unknown.length > 0) {
        console.log(chalk.red(`[-] Unknown skill: ${unknown.join(', ')}`));
        console.log(chalk.gray('    Run ') + chalk.cyan('npx vibecurb-cli list') + chalk.gray(' to see available skills.'));
        process.exit(1);
    }

    const spinner = ora('Injecting constraints into .agents/skills...').start();
    setTimeout(() => {
        const installed = [];
        for (const name of names) {
            try {
                const dest = installSkill(name);
                installed.push(path.relative(process.cwd(), dest));
            } catch (err) {
                spinner.fail(chalk.red(`[-] Error loading ${name}: ${err.message}`));
                process.exit(1);
            }
        }

        spinner.succeed(chalk.green.bold(' Modular Injection Complete!'));
        console.log(chalk.yellow(`\n[+] ${installed.length} skill${installed.length === 1 ? '' : 's'} deployed:`));
        for (const rel of installed) {
            console.log(chalk.gray(`    ↳ ${rel}`));
        }
        console.log(chalk.gray('\n@ mention the specific SKILL.md file you need in your IDE.\n'));
    }, 1200);
}

function commandInteractive() {
    printBanner();

    const questions = [
        {
            type: 'checkbox',
            name: 'skills',
            message: 'Select constraints to inject (space to toggle):',
            choices: SKILLS.map((s) => ({
                name: `${s.name} (${s.description})`,
                value: s.name,
            })),
        },
    ];

    inquirer.prompt(questions).then((answers) => {
        if (answers.skills.length === 0) {
            console.log(chalk.red('[-] No skills selected. Aborting.'));
            process.exit(1);
        }
        commandAdd(answers.skills);
    });
}

function commandHelp() {
    printBanner();
    console.log(chalk.white.bold('Usage:'));
    console.log(`  ${chalk.cyan('npx vibecurb-cli')}                 ${chalk.gray('Interactive picker')}`);
    console.log(`  ${chalk.cyan('npx vibecurb-cli list')}            ${chalk.gray('View all available pipelines')}`);
    console.log(`  ${chalk.cyan('npx vibecurb-cli add <skill>')}     ${chalk.gray('Install a specific skill (space-separated for multiple)')}`);
    console.log(`  ${chalk.cyan('npx vibecurb-cli help')}            ${chalk.gray('Show this help')}`);
    console.log('');
}

function main() {
    const [command, ...args] = process.argv.slice(2);

    switch (command) {
        case undefined:
            commandInteractive();
            break;
        case 'list':
        case 'ls':
            commandList();
            break;
        case 'add':
        case 'install':
            commandAdd(args);
            break;
        case 'help':
        case '--help':
        case '-h':
            commandHelp();
            break;
        default:
            printBanner();
            console.log(chalk.red(`[-] Unknown command: ${command}`));
            console.log(chalk.gray('    Run ') + chalk.cyan('npx vibecurb-cli help') + chalk.gray(' for usage.'));
            process.exit(1);
    }
}

main();
