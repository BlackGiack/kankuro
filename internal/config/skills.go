package config

import (
	"path/filepath"
	"sort"
)

// ListSkills returns the skill registry sorted by name, always including built-in skills.
func (r *FileRepository) ListSkills() ([]Skill, error) {
	r.mu.Lock()
	defer r.mu.Unlock()
	return r.listSkillsLocked()
}

func (r *FileRepository) listSkillsLocked() ([]Skill, error) {
	f, err := r.LoadSkillsFile()
	if err != nil {
		return nil, err
	}
	skills := MergeBuiltinSkills(f.Skills)
	sort.Slice(skills, func(i, j int) bool { return skills[i].Name < skills[j].Name })
	return skills, nil
}

// LoadSkillsFile reads and normalizes the skill-registry YAML payload.
func (r *FileRepository) LoadSkillsFile() (SkillsFile, error) {
	path := filepath.Join(r.dir, SkillsFilename)
	f := SkillsFile{}
	if err := ReadYAML(path, &f); err != nil {
		return SkillsFile{}, err
	}
	if f.SchemaVersion == 0 {
		f.SchemaVersion = SchemaVersion
	}
	if f.Skills == nil {
		f.Skills = []Skill{}
	}
	return f, nil
}

// WriteSkillsFile writes skills data using the current schema version.
func (r *FileRepository) WriteSkillsFile(f SkillsFile) error {
	f.SchemaVersion = SchemaVersion
	return r.writeGenerated(filepath.Join(r.dir, SkillsFilename), f)
}
