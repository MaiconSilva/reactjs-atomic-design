import { useState } from 'react';
import { PageHeader } from '../../components/organisms/PageHeader';
import { SectionCard } from '../../components/organisms/SectionCard';
import {
  Button,
  Label,
  InputBase,
  SelectBase,
  RadioGroupBase,
  Toggle,
  ReadOnlyBase,
  Icon,
  LoadingSpinner,
  Card,
  Badge,
  IconButton,
  Input,
  SearchInput,
  Checkbox,
} from '../../components/atoms';
import {
  Check,
  X,
  AlertCircle,
  Info,
  Trash2,
  Edit,
  Save,
  Plus,
  Search,
  Mail,
  Phone,
  User,
  Lock,
  Eye,
  EyeOff,
  Edit3,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const selectOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
];

const radioOptions = [
  { value: 'pf', label: 'Individual' },
  { value: 'pj', label: 'Business Entity' },
];

export function AtomsCatalog() {
  const [inputValue, setInputValue] = useState('');
  const [selectValue, setSelectValue] = useState('');
  const [radioValue, setRadioValue] = useState('pf');
  const [toggleValue, setToggleValue] = useState(false);
  const [showSpinner, setShowSpinner] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Atoms Catalog"
        subtitle="Design System atomic components documentation"
      />

      {/* Button Section */}
      <SectionCard title="Button" subtitle="Buttons with style variants and sizes">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="primary" size="sm">Small</Button>
            <Button variant="primary" size="md">Medium</Button>
            <Button variant="primary" size="lg">Large</Button>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="primary" disabled>Disabled</Button>
            <Button variant="secondary" disabled>Disabled</Button>
          </div>
        </div>
      </SectionCard>

      {/* Label Section */}
      <SectionCard title="Label" subtitle="Form labels with standardized style">
        <div className="space-y-4 max-w-md">
          <div>
            <Label htmlFor="label-example">Standard Label</Label>
            <InputBase id="label-example" placeholder="Field with label" />
          </div>
          <div>
            <Label htmlFor="label-required" required>Required Label</Label>
            <InputBase id="label-required" placeholder="Required field" />
          </div>
        </div>
      </SectionCard>

      {/* InputBase Section */}
      <SectionCard title="InputBase" subtitle="Base text input field">
        <div className="space-y-4 max-w-md">
          <InputBase
            placeholder="Default placeholder"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <InputBase
            placeholder="Field with error"
            hasError
            value="Invalid value"
          />
          <InputBase
            placeholder="Disabled field"
            disabled
            value="Disabled value"
          />
          <div className="relative">
            <InputBase
              type={showPassword ? 'text' : 'password'}
              placeholder="Password field"
              value="password123"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
            >
              <Icon icon={showPassword ? EyeOff : Eye} size="sm" />
            </button>
          </div>
        </div>
      </SectionCard>

      {/* SelectBase Section */}
      <SectionCard title="SelectBase" subtitle="Dropdown selection field">
        <div className="space-y-4 max-w-md">
          <SelectBase
            options={selectOptions}
            placeholder="Select an option"
            value={selectValue}
            onChange={(e) => setSelectValue(e.target.value)}
          />
          <SelectBase
            options={selectOptions}
            value="option2"
            hasError
          />
          <SelectBase
            options={selectOptions}
            disabled
            value="option1"
          />
        </div>
      </SectionCard>

      {/* RadioGroupBase Section */}
      <SectionCard title="RadioGroupBase" subtitle="Radio button group">
        <div className="space-y-4">
          <RadioGroupBase
            name="person-type"
            options={radioOptions}
            value={radioValue}
            onChange={(e) => setRadioValue(e.target.value)}
          />
        </div>
      </SectionCard>

      {/* Toggle Section */}
      <SectionCard title="Toggle" subtitle="Toggle switch">
        <div className="space-y-4 max-w-md">
          <Toggle
            label="Email notifications"
            description="Receive updates about your customers"
            checked={toggleValue}
            onChange={(e) => setToggleValue(e.target.checked)}
          />
          <Toggle
            label="Dark mode"
            checked={false}
            disabled
          />
          <Toggle
            label="No description"
            checked={true}
            onChange={() => {}}
          />
        </div>
      </SectionCard>

      {/* ReadOnlyBase Section */}
      <SectionCard title="ReadOnlyBase" subtitle="Read-only display field">
        <div className="space-y-4 max-w-md">
          <ReadOnlyBase value="ID-12345-ABC" />
          <ReadOnlyBase value="2024-01-15T10:30:00Z" />
        </div>
      </SectionCard>

      {/* Icon Section */}
      <SectionCard title="Icon" subtitle="Icons with standardized sizes">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <Icon icon={Check} size="xs" className="text-accent-success" />
              <span className="text-sm text-ink-muted">xs</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon icon={Check} size="sm" className="text-accent-success" />
              <span className="text-sm text-ink-muted">sm</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon icon={Check} size="md" className="text-accent-success" />
              <span className="text-sm text-ink-muted">md</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon icon={Check} size="lg" className="text-accent-success" />
              <span className="text-sm text-ink-muted">lg</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Icon icon={AlertCircle} size="md" className="text-accent-danger" />
            <Icon icon={Info} size="md" className="text-accent-cobalt" />
            <Icon icon={Mail} size="md" className="text-ink" />
            <Icon icon={Phone} size="md" className="text-ink" />
            <Icon icon={User} size="md" className="text-ink" />
            <Icon icon={Lock} size="md" className="text-ink-muted" />
            <Icon icon={Trash2} size="md" className="text-accent-danger" />
            <Icon icon={Edit} size="md" className="text-accent-cobalt" />
            <Icon icon={Save} size="md" className="text-accent-success" />
            <Icon icon={Plus} size="md" className="text-ink" />
            <Icon icon={Search} size="md" className="text-ink-muted" />
            <Icon icon={X} size="md" className="text-ink-muted" />
          </div>
        </div>
      </SectionCard>

      {/* LoadingSpinner Section */}
      <SectionCard title="LoadingSpinner" subtitle="Loading indicator">
        <div className="space-y-4">
          <div className="flex items-center gap-8">
            <LoadingSpinner size="sm" text="Loading..." />
            <LoadingSpinner size="md" text="Loading..." />
            <LoadingSpinner size="lg" text="Loading..." />
          </div>
          <div className="pt-4 border-t border-structure-border">
            <Button
              variant="secondary"
              onClick={() => {
                setShowSpinner(true);
                setTimeout(() => setShowSpinner(false), 3000);
              }}
            >
              {showSpinner ? 'Loading...' : 'Test Fullscreen Spinner'}
            </Button>
          </div>
        </div>
      </SectionCard>

      {/* Card Section */}
      <SectionCard title="Card" subtitle="Content container with optional icon">
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card>
              <p className="text-sm text-ink-muted">Simple card</p>
              <p className="text-2xl font-semibold text-ink mt-1">$ 1,234.56</p>
            </Card>
            <Card icon={Check} iconColor="success">
              <p className="text-sm text-ink-muted">Card with icon</p>
              <p className="text-2xl font-semibold text-accent-success mt-1">12</p>
            </Card>
            <Card icon={Info} iconColor="info">
              <p className="text-sm text-ink-muted">Information</p>
              <p className="text-2xl font-semibold text-brand-cyan mt-1">5</p>
            </Card>
            <Card icon={AlertCircle} iconColor="warning">
              <p className="text-sm text-ink-muted">Alerts</p>
              <p className="text-2xl font-semibold text-status-warning mt-1">3</p>
            </Card>
          </div>
        </div>
      </SectionCard>

      {/* Badge Section */}
      <SectionCard title="Badge" subtitle="Labels for status and classifications">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="default">Default</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="danger">Danger</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="success" size="md">Large Badge</Badge>
            <Badge variant="danger" size="md">Large Badge</Badge>
          </div>
        </div>
      </SectionCard>

      {/* IconButton Section */}
      <SectionCard title="IconButton" subtitle="Action buttons with icons">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <IconButton icon={Edit3} variant="primary" title="Edit" />
            <IconButton icon={Trash2} variant="danger" title="Delete" />
            <IconButton icon={X} title="Close" />
            <IconButton icon={ChevronLeft} title="Previous" />
            <IconButton icon={ChevronRight} title="Next" />
          </div>
          <div className="flex items-center gap-2">
            <IconButton icon={Edit3} variant="primary" size="sm" title="Small" />
            <IconButton icon={Trash2} variant="danger" size="sm" title="Small" />
            <IconButton icon={X} size="sm" title="Small" />
          </div>
        </div>
      </SectionCard>

      {/* Input Section */}
      <SectionCard title="Input" subtitle="Input field with optional icon">
        <div className="space-y-4 max-w-md">
          <Input placeholder="Default input" />
          <Input icon={Mail} placeholder="Input with icon" />
          <Input icon={Lock} type="password" placeholder="Password" />
          <Input hasError placeholder="Input with error" />
          <Input disabled value="Disabled input" />
        </div>
      </SectionCard>

      {/* SearchInput Section */}
      <SectionCard title="SearchInput" subtitle="Optimized search field">
        <div className="space-y-4 max-w-md">
          <SearchInput
            placeholder="Search by name, email or document..."
          />
        </div>
      </SectionCard>

      {/* Checkbox Section */}
      <SectionCard title="Checkbox" subtitle="Selection checkbox">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <Checkbox />
              <span className="text-sm text-ink">Not selected</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <Checkbox defaultChecked />
              <span className="text-sm text-ink">Selected</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <Checkbox disabled />
              <span className="text-sm text-ink-muted">Disabled</span>
            </label>
          </div>
        </div>
      </SectionCard>

      {showSpinner && (
        <div className="fixed inset-0 z-50">
          <LoadingSpinner fullScreen text="Processing..." />
        </div>
      )}
    </div>
  );
}
