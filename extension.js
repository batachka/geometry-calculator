'use strict';

const vscode = require('vscode');
const { calculate, operations } = require('./geometry');

const COMMAND = 'geometryCalculator.calculate';
const COPY = 'Скопировать результат';

function validateInput(operation, text) {
    try {
        calculate(operation, text);
        return undefined;
    } catch (error) {
        return error.message;
    }
}

async function runCalculator() {
    const items = operations.map((operation) => ({
        label: operation.label,
        description: operation.parameters,
        operation,
    }));

    const choice = await vscode.window.showQuickPick(items, {
        title: 'Геометрический калькулятор',
        placeHolder: 'Выбери фигуру и расчёт',
    });
    if (!choice) {
        return;
    }

    const operation = choice.operation;
    const input = await vscode.window.showInputBox({
        title: operation.label,
        prompt: `Введи размеры через пробел (${operation.parameters})`,
        placeHolder: operation.example,
        validateInput: (text) => validateInput(operation, text),
    });
    if (input === undefined) {
        return;
    }

    const result = calculate(operation, input).toString();
    const action = await vscode.window.showInformationMessage(
        `${operation.label} = ${result}`,
        COPY,
    );
    if (action === COPY) {
        await vscode.env.clipboard.writeText(result);
    }
}

function activate(context) {
    const command = vscode.commands.registerCommand(COMMAND, runCalculator);
    context.subscriptions.push(command);
}

module.exports = { activate };
