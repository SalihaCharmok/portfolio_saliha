<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function publicIndex()
    {
        $projects = Project::latest()->get();

        if ($projects->isEmpty()) {
            return response()->json([
                [
                    "id" => 1,
                    "title" => "KS Transport (Abschlussprojekt)",
                    "slug" => "ks-transport",
                    "description" => "Web-App für Transport-Workflows mit sauberem UX/UI und einem modernen Frontend. Live-Schaltung auf Anfrage verfügbar.",
                    "image" => "/projects/ks_dashboard.png",
                    "tech_stack" => "Laravel, React, Datenbank",
                    "live_url" => null
                ],
                [
                    "id" => 2,
                    "title" => "Responsive Landingpage System",
                    "slug" => "responsive-landingpage-system",
                    "description" => "Ein skalierbares Layout-System für kleine Unternehmen: Design konsistent, schnell & conversion-orientiert.",
                    "image" => "/projects/ks_landing.png",
                    "tech_stack" => "HTML, CSS, JavaScript, React",
                    "live_url" => null
                ],
                [
                    "id" => 3,
                    "title" => "CMS & Performance Setup",
                    "slug" => "cms-performance-setup",
                    "description" => "Content Management & technische Optimierung: Struktur, APIs, schnelle Ladezeiten und wartbarer Code.",
                    "image" => "/projects/ks_customer.png",
                    "tech_stack" => "Laravel, React, Performance",
                    "live_url" => null
                ]
            ]);
    }

    return response()->json($projects);
}

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|unique:projects',
            'description' => 'required|string',
            'image' => 'nullable|string',
            'tech_stack' => 'nullable|string',
            'live_url' => 'nullable|string'
        ]);
    
        $project = Project::create($validated);
    
        return response()->json($project, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        return response()->json($project);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Project  $project)
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'slug' => 'sometimes|required|string|unique:projects,slug,' . $project->id,
            'description' => 'sometimes|required|string',
            'image' => 'nullable|string',
            'tech_stack' => 'nullable|string',
            'live_url' => 'nullable|string'
        ]);
    
        $project->update($validated);
    
        return response()->json($project);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Project $project)
    {
        $project->delete();

        return response()->json([
            'message' => 'Projekt gelöscht'
        ]);
    }
}
