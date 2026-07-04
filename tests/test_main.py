import subprocess
import importlib
import pytest
from pathlib import Path
from unittest.mock import patch, MagicMock

# ninjarchi_cli requires `pip install -e .` in the dev environment.
# Skip gracefully if the package isn't installed rather than breaking collection.
try:
    from ninjarchi_cli.main import is_git_repo
except ModuleNotFoundError:
    pytest.skip(
        "ninjarchi_cli not installed — run `pip install -e .` then retry.",
        allow_module_level=True,
    )

def test_is_git_repo_true():
    """Test is_git_repo when it is inside a valid git repo."""
    with patch("pathlib.Path.is_dir") as mock_is_dir:
        mock_is_dir.return_value = True
        with patch("subprocess.run") as mock_run:
            mock_run.return_value = MagicMock()

            result = is_git_repo(Path("/some/repo"))

            assert result is True
            mock_run.assert_called_once_with(
                ["git", "rev-parse", "--is-inside-work-tree"],
                check=True,
                capture_output=True,
                cwd=Path("/some/repo"),
            )

def test_is_git_repo_false():
    """Test is_git_repo when it is not inside a git repo."""
    with patch("pathlib.Path.is_dir") as mock_is_dir:
        mock_is_dir.return_value = True
        with patch("subprocess.run") as mock_run:
            mock_run.side_effect = subprocess.CalledProcessError(
                returncode=128, cmd=["git", "rev-parse", "--is-inside-work-tree"]
            )

            result = is_git_repo(Path("/some/non/repo"))

            assert result is False
            mock_run.assert_called_once()

def test_is_git_repo_not_found():
    """Test is_git_repo when git command is not found."""
    with patch("pathlib.Path.is_dir") as mock_is_dir:
        mock_is_dir.return_value = True
        with patch("subprocess.run") as mock_run:
            mock_run.side_effect = FileNotFoundError()

            result = is_git_repo(Path("/some/path"))

            assert result is False
            mock_run.assert_called_once()

def test_is_git_repo_not_a_dir():
    """Test is_git_repo when the provided path is not a directory."""
    with patch("pathlib.Path.is_dir") as mock_is_dir:
        mock_is_dir.return_value = False
        with patch("subprocess.run") as mock_run:
            result = is_git_repo(Path("/some/file.txt"))

            assert result is False
            mock_run.assert_not_called()

def test_is_git_repo_default_path():
    """Test is_git_repo when no path is provided, it should use Path.cwd()."""
    with patch("pathlib.Path.cwd") as mock_cwd:
        mock_cwd.return_value = Path("/mocked/cwd")
        with patch("pathlib.Path.is_dir") as mock_is_dir:
            mock_is_dir.return_value = True
            with patch("subprocess.run") as mock_run:
                mock_run.return_value = MagicMock()

                result = is_git_repo()

                assert result is True
                mock_run.assert_called_once_with(
                    ["git", "rev-parse", "--is-inside-work-tree"],
                    check=True,
                    capture_output=True,
                    cwd=Path("/mocked/cwd"),
                )
