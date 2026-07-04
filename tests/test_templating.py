import pytest
from ninjarchi_core.templating import TemplatingEngine

def test_render_string_basic():
    engine = TemplatingEngine()
    template = "Hello {{ name }}!"
    context = {"name": "World"}
    result = engine.render_string(template, context)
    assert result == "Hello World!"

def test_render_string_missing_context():
    engine = TemplatingEngine()
    template = "Hello {{ name }}!"
    context = {}
    result = engine.render_string(template, context)
    assert result == "Hello !"

def test_render_string_empty_context():
    engine = TemplatingEngine()
    template = "Hello World!"
    context = {}
    result = engine.render_string(template, context)
    assert result == "Hello World!"

def test_render_file_success(tmp_path):
    template_dir = tmp_path / "templates"
    template_dir.mkdir()
    template_file = template_dir / "test.j2"
    template_file.write_text("Hello {{ name }}!")

    engine = TemplatingEngine(templates_dir=str(template_dir))
    context = {"name": "Jules"}
    result = engine.render_file("test.j2", context)
    assert result == "Hello Jules!"

def test_render_file_missing_dir_exception():
    engine = TemplatingEngine()
    with pytest.raises(ValueError, match="TemplatingEngine initialized without a templates directory."):
        engine.render_file("test.j2", {"name": "Jules"})
