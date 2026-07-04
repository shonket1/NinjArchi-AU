from unittest.mock import patch

from ninjarchi_cli.utils import check_tool

def test_check_tool_found():
    """Test check_tool when the tool is installed."""
    with patch("shutil.which") as mock_which:
        mock_which.return_value = "/usr/bin/git"
        assert check_tool("git") is True
        mock_which.assert_called_once_with("git")

def test_check_tool_not_found():
    """Test check_tool when the tool is NOT installed."""
    with patch("shutil.which") as mock_which:
        mock_which.return_value = None
        assert check_tool("nonexistent-tool") is False
        mock_which.assert_called_once_with("nonexistent-tool")
