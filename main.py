import json
import os
from fastapi import FastAPI, Request, Response, Depends
from fastapi.responses import HTMLResponse, JSONResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from typing import Optional
from pydantic import BaseModel

app = FastAPI(title="Web & System Global Agency", version="1.0.0")

# Mount Static Files
app.mount("/static", StaticFiles(directory="static"), name="static")

# Setup Jinja2 Templates
templates = Jinja2Templates(directory="templates")

# Load Translations JSON
translations_path = os.path.join(os.path.dirname(__file__), "translations.json")
try:
    with open(translations_path, "r", encoding="utf-8") as f:
        translations = json.load(f)
except Exception as e:
    print(f"Error loading translations: {e}")
    translations = {"ja": {}, "en": {}, "th": {}}


# Contact Form Pydantic Schema
class ContactForm(BaseModel):
    name: str
    company: Optional[str] = None
    email: str
    tel: str
    service: str
    budget: str
    content: str


# Language Handler utility
def get_language(request: Request, response: Response) -> str:
    # 1. Check query parameter
    lang = request.query_params.get("lang")
    if lang in ["ja", "en", "th"]:
        # Set cookie and return
        response.set_cookie(key="site-language", value=lang, max_age=31536000) # 1 year
        return lang
        
    # 2. Check cookie
    lang_cookie = request.cookies.get("site-language")
    if lang_cookie in ["ja", "en", "th"]:
        return lang_cookie
        
    # 3. Check Accept-Language header
    accept_lang = request.headers.get("accept-language", "")
    if accept_lang:
        primary_lang = accept_lang.split(",")[0].split("-")[0].lower()
        if primary_lang in ["ja", "en", "th"]:
            return primary_lang
            
    # Default fallback
    return "ja"


# Helper to build the rendering context
def get_render_context(request: Request, response: Response):
    lang = get_language(request, response)
    return {
        "request": request,
        "language": lang,
        "t": translations.get(lang, translations["ja"]),
        "current_path": request.url.path
    }


@app.get("/", response_class=HTMLResponse)
async def home(request: Request, response: Response):
    context = get_render_context(request, response)
    # Redirect if ?lang=... is present to clean the URL query string (optional, but keep simple)
    if request.query_params.get("lang") in ["ja", "en", "th"]:
        # To avoid infinite redirect loop, only redirect if it's set in the query string
        redirect_url = str(request.url.remove_query_params("lang"))
        res = RedirectResponse(url=redirect_url)
        res.set_cookie(key="site-language", value=request.query_params.get("lang"), max_age=31536000)
        return res
    return templates.TemplateResponse("index.html", context)


@app.get("/services", response_class=HTMLResponse)
async def services(request: Request, response: Response):
    context = get_render_context(request, response)
    if request.query_params.get("lang") in ["ja", "en", "th"]:
        redirect_url = str(request.url.remove_query_params("lang"))
        res = RedirectResponse(url=redirect_url)
        res.set_cookie(key="site-language", value=request.query_params.get("lang"), max_age=31536000)
        return res
    return templates.TemplateResponse("services.html", context)


@app.get("/pricing", response_class=HTMLResponse)
async def pricing(request: Request, response: Response):
    context = get_render_context(request, response)
    if request.query_params.get("lang") in ["ja", "en", "th"]:
        redirect_url = str(request.url.remove_query_params("lang"))
        res = RedirectResponse(url=redirect_url)
        res.set_cookie(key="site-language", value=request.query_params.get("lang"), max_age=31536000)
        return res
    return templates.TemplateResponse("pricing.html", context)


@app.get("/works", response_class=HTMLResponse)
async def works(request: Request, response: Response):
    context = get_render_context(request, response)
    if request.query_params.get("lang") in ["ja", "en", "th"]:
        redirect_url = str(request.url.remove_query_params("lang"))
        res = RedirectResponse(url=redirect_url)
        res.set_cookie(key="site-language", value=request.query_params.get("lang"), max_age=31536000)
        return res
    return templates.TemplateResponse("works.html", context)


@app.get("/blog", response_class=HTMLResponse)
async def blog(request: Request, response: Response):
    context = get_render_context(request, response)
    
    # Check if lang is in query params to set cookie and redirect
    if request.query_params.get("lang") in ["ja", "en", "th"]:
        # Retain other parameters like post
        lang_val = request.query_params.get("lang")
        cleaned_url = request.url.remove_query_params("lang")
        res = RedirectResponse(url=str(cleaned_url))
        res.set_cookie(key="site-language", value=lang_val, max_age=31536000)
        return res

    post_id = request.query_params.get("post")
    active_post = None
    if post_id:
        posts = context["t"].get("blog", {}).get("posts", [])
        for p in posts:
            if p.get("id") == post_id:
                active_post = p
                break
                
    context["active_post"] = active_post
    return templates.TemplateResponse("blog.html", context)


@app.get("/company", response_class=HTMLResponse)
async def company(request: Request, response: Response):
    context = get_render_context(request, response)
    if request.query_params.get("lang") in ["ja", "en", "th"]:
        redirect_url = str(request.url.remove_query_params("lang"))
        res = RedirectResponse(url=redirect_url)
        res.set_cookie(key="site-language", value=request.query_params.get("lang"), max_age=31536000)
        return res
    return templates.TemplateResponse("company.html", context)


@app.get("/contact", response_class=HTMLResponse)
async def contact_get(request: Request, response: Response):
    context = get_render_context(request, response)
    if request.query_params.get("lang") in ["ja", "en", "th"]:
        # Preserving query params like service or plan
        lang_val = request.query_params.get("lang")
        cleaned_url = request.url.remove_query_params("lang")
        res = RedirectResponse(url=str(cleaned_url))
        res.set_cookie(key="site-language", value=lang_val, max_age=31536000)
        return res
    return templates.TemplateResponse("contact.html", context)


@app.post("/contact")
async def contact_post(form: ContactForm):
    # Logs form submission detail on console (useful for Railway logs review)
    print("--- NEW CONTACT FORM SUBMISSION ---")
    print(f"Name: {form.name}")
    print(f"Company: {form.company or 'N/A'}")
    print(f"Email: {form.email}")
    print(f"Phone: {form.tel}")
    print(f"Service requested: {form.service}")
    print(f"Budget estimated: {form.budget}")
    print(f"Message details:\n{form.content}")
    print("-----------------------------------")
    
    # Respond success to AJAX request
    return JSONResponse(content={"status": "success", "message": "Inquiry submitted successfully"})
