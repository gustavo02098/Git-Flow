# Git Flow

Repositório de testes para praticar Git, GitHub e Git Flow.

## 1. Configuração inicial

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu-email@example.com"
git config --list
```

## 2. Criar ou baixar um repositório

```bash
git init
git clone https://github.com/usuario/repositorio.git
git remote -v
git remote add origin https://github.com/usuario/repositorio.git
```

## 3. Verificar alterações e preparar commits

```bash
git status
git add README.md
git add .
git commit -m "mensagem do commit"
git log --oneline
git show
```

## 4. Enviar e atualizar alterações

```bash
git push -u origin main
git push
git pull
git fetch
```

## 5. Branches

```bash
git branch
git branch nome-da-branch
git switch nome-da-branch
git switch -c nova-branch
git checkout nome-da-branch
git checkout -b nova-branch
git push -u origin nome-da-branch
git merge nome-da-branch
git branch -d nome-da-branch
```

## 6. Git Flow básico

O fluxo normalmente utiliza as branches `main` e `develop`, além de branches temporárias:

```bash
git switch main
git switch -c develop
git push -u origin develop

git switch develop
git switch -c feature/nova-funcionalidade
# Faça as alterações e os commits
git push -u origin feature/nova-funcionalidade
# Abra um Pull Request para develop no GitHub
```

Outros tipos comuns:
- `feature/`: desenvolvimento de funcionalidades.
- `bugfix/`: correção de erros durante o desenvolvimento.
- `release/`: preparação de uma versão.
- `hotfix/`: correção urgente em produção.

## 7. Corrigir commits

```bash
git commit --amend -m "nova mensagem"
git add arquivo
git commit --amend --no-edit
git revert HASH_DO_COMMIT
git reset --soft HEAD~1
git reset --mixed HEAD~1
```

Atenção: `git reset --hard` descarta alterações locais. Use com cuidado. Evite reescrever commits que já foram compartilhados; prefira `git revert` nesses casos.

## 8. Desfazer e recuperar alterações

```bash
git restore arquivo
git restore --staged arquivo
git stash
git stash list
git stash pop
git reflog
```

## 9. Tags e versões

```bash
git tag
git tag v1.0.0
git push origin v1.0.0
```

## 10. Pull Requests no GitHub

1. Envie sua branch com `git push`.
2. No GitHub, abra **Pull requests**.
3. Clique em **New pull request**.
4. Escolha a branch de destino e a branch de origem.
5. Revise e crie o Pull Request.

---
Projeto acadêmico para praticar Git e GitHub.
