import chalk from "chalk";

const name = process.argv[2];
if (!name) {
   console.log(chalk.red("Ism kiriting!"))
} else {
  console.log(chalk.green(`Salom, ${name}!`));
}
